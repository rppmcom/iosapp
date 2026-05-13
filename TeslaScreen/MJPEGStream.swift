import Foundation

/// Fan-out broadcaster of JPEG frames. Each subscriber receives the most recent
/// frame; if a subscriber is still writing when a new frame arrives, the old
/// frame is dropped so slow clients don't back-pressure the publisher.
final class MJPEGStream {
    private let queue = DispatchQueue(label: "tesla.stream.broadcast", attributes: .concurrent)
    private var clients: [UUID: (Data) -> Void] = [:]
    var clientCountChanged: ((Int) -> Void)?

    func publish(_ jpeg: Data) {
        queue.async(flags: .barrier) {
            for send in self.clients.values {
                send(jpeg)
            }
        }
    }

    func addClient(_ send: @escaping (Data) -> Void) -> UUID {
        let id = UUID()
        queue.async(flags: .barrier) {
            self.clients[id] = send
            let count = self.clients.count
            DispatchQueue.main.async { self.clientCountChanged?(count) }
        }
        return id
    }

    func removeClient(_ id: UUID) {
        queue.async(flags: .barrier) {
            guard self.clients.removeValue(forKey: id) != nil else { return }
            let count = self.clients.count
            DispatchQueue.main.async { self.clientCountChanged?(count) }
        }
    }
}
