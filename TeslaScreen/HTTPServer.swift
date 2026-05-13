import Foundation
import Network

final class HTTPServer {
    private var listener: NWListener?
    private weak var stream: MJPEGStream?
    private let boundary = "tesla-screen-boundary"

    func start(port: UInt16, stream: MJPEGStream) throws {
        self.stream = stream
        let params = NWParameters.tcp
        params.allowLocalEndpointReuse = true
        guard let nwPort = NWEndpoint.Port(rawValue: port) else {
            throw NSError(domain: "TeslaScreen", code: 2,
                          userInfo: [NSLocalizedDescriptionKey: "Invalid port \(port)."])
        }
        let listener = try NWListener(using: params, on: nwPort)
        listener.newConnectionHandler = { [weak self] conn in
            self?.handle(conn)
        }
        listener.stateUpdateHandler = { state in
            if case .failed(let err) = state {
                NSLog("TeslaScreen listener failed: \(err)")
            }
        }
        listener.start(queue: DispatchQueue(label: "tesla.server"))
        self.listener = listener
    }

    func stop() {
        listener?.cancel()
        listener = nil
    }

    private func handle(_ conn: NWConnection) {
        conn.start(queue: DispatchQueue(label: "tesla.conn.\(UUID().uuidString)"))
        readRequestHead(conn: conn, buffer: Data())
    }

    private func readRequestHead(conn: NWConnection, buffer: Data) {
        conn.receive(minimumIncompleteLength: 1, maximumLength: 4096) { [weak self] data, _, isComplete, error in
            guard let self else { return }
            var buf = buffer
            if let data { buf.append(data) }
            if let terminator = buf.range(of: Data("\r\n\r\n".utf8)) {
                let head = buf.subdata(in: 0..<terminator.lowerBound)
                self.respond(conn: conn, head: head)
                return
            }
            if error != nil || isComplete || buf.count > 64 * 1024 {
                conn.cancel(); return
            }
            self.readRequestHead(conn: conn, buffer: buf)
        }
    }

    private func respond(conn: NWConnection, head: Data) {
        let headString = String(data: head, encoding: .utf8) ?? ""
        let firstLine = headString.split(whereSeparator: { $0 == "\r" || $0 == "\n" }).first.map(String.init) ?? ""
        let parts = firstLine.split(separator: " ")
        let rawPath = parts.count >= 2 ? String(parts[1]) : "/"
        let path = rawPath.split(separator: "?").first.map(String.init) ?? rawPath

        switch path {
        case "/", "/index.html":
            sendIndex(conn: conn)
        case "/stream":
            sendStream(conn: conn)
        default:
            sendNotFound(conn: conn)
        }
    }

    private func sendIndex(conn: NWConnection) {
        let html = """
        <!doctype html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
          <title>Tesla Screen</title>
          <style>
            html, body { margin: 0; padding: 0; height: 100%; background: #000; overflow: hidden; }
            body { display: flex; align-items: center; justify-content: center; cursor: none; }
            img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; }
            .hint { position: fixed; left: 12px; bottom: 10px; color: #888; font: 12px -apple-system, sans-serif; opacity: 0.5; }
          </style>
        </head>
        <body>
          <img id="s" src="/stream" alt="">
          <div class="hint">tap to fullscreen</div>
          <script>
            const img = document.getElementById('s');
            document.body.addEventListener('click', () => {
              const el = document.documentElement;
              if (el.requestFullscreen) el.requestFullscreen().catch(()=>{});
            });
            img.addEventListener('error', () => {
              setTimeout(() => { img.src = '/stream?ts=' + Date.now(); }, 1000);
            });
          </script>
        </body>
        </html>
        """
        let body = Data(html.utf8)
        let header = """
        HTTP/1.1 200 OK\r
        Content-Type: text/html; charset=utf-8\r
        Content-Length: \(body.count)\r
        Cache-Control: no-store\r
        Connection: close\r
        \r

        """
        var resp = Data(header.utf8)
        resp.append(body)
        conn.send(content: resp, completion: .contentProcessed { _ in conn.cancel() })
    }

    private func sendNotFound(conn: NWConnection) {
        let body = Data("not found".utf8)
        let header = """
        HTTP/1.1 404 Not Found\r
        Content-Type: text/plain\r
        Content-Length: \(body.count)\r
        Connection: close\r
        \r

        """
        var resp = Data(header.utf8)
        resp.append(body)
        conn.send(content: resp, completion: .contentProcessed { _ in conn.cancel() })
    }

    private func sendStream(conn: NWConnection) {
        guard let stream else { conn.cancel(); return }

        let header = """
        HTTP/1.1 200 OK\r
        Content-Type: multipart/x-mixed-replace; boundary=\(boundary)\r
        Cache-Control: no-store\r
        Pragma: no-cache\r
        Connection: close\r
        \r

        """
        conn.send(content: Data(header.utf8), completion: .contentProcessed { _ in })

        let writeQueue = DispatchQueue(label: "tesla.client.\(UUID().uuidString)")
        let lock = NSLock()
        var pending: Data? = nil
        var sending = false
        var closed = false
        let boundaryStr = boundary

        let clientID = stream.addClient { jpeg in
            lock.lock()
            if closed { lock.unlock(); return }
            pending = jpeg
            let shouldKick = !sending
            if shouldKick { sending = true }
            lock.unlock()
            guard shouldKick else { return }

            writeQueue.async {
                while true {
                    lock.lock()
                    if closed { sending = false; lock.unlock(); return }
                    let next = pending
                    pending = nil
                    if next == nil { sending = false; lock.unlock(); return }
                    lock.unlock()

                    guard let frame = next else { return }
                    let part = """
                    --\(boundaryStr)\r
                    Content-Type: image/jpeg\r
                    Content-Length: \(frame.count)\r
                    \r

                    """
                    var chunk = Data(part.utf8)
                    chunk.append(frame)
                    chunk.append(Data("\r\n".utf8))

                    let sem = DispatchSemaphore(value: 0)
                    var failed = false
                    conn.send(content: chunk, completion: .contentProcessed { err in
                        if err != nil { failed = true }
                        sem.signal()
                    })
                    sem.wait()
                    if failed {
                        lock.lock(); closed = true; sending = false; lock.unlock()
                        return
                    }
                }
            }
        }

        conn.stateUpdateHandler = { [weak stream] state in
            switch state {
            case .failed, .cancelled:
                lock.lock(); closed = true; lock.unlock()
                stream?.removeClient(clientID)
            default: break
            }
        }
    }
}
