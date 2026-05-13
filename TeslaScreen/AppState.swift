import SwiftUI
import CoreGraphics

enum CaptureMode: String, CaseIterable, Identifiable {
    case fullDisplay = "Full display"
    case region = "Region"
    var id: String { rawValue }
}

@MainActor
final class AppState: ObservableObject {
    @Published var captureMode: CaptureMode = .fullDisplay
    @Published var regionX: Int = 0
    @Published var regionY: Int = 0
    @Published var regionWidth: Int = 1280
    @Published var regionHeight: Int = 720
    @Published var fps: Int = 20
    @Published var jpegQuality: Double = 0.6
    @Published var maxWidth: Int = 1600
    @Published var port: Int = 8765

    @Published var isStreaming: Bool = false
    @Published var statusMessage: String = "Idle"
    @Published var localURLs: [String] = []
    @Published var clientCount: Int = 0

    private let capture = ScreenCapture()
    private let server = HTTPServer()
    private let stream = MJPEGStream()

    func start() async {
        guard !isStreaming else { return }
        statusMessage = "Starting…"

        if !CGPreflightScreenCaptureAccess() {
            _ = CGRequestScreenCaptureAccess()
            statusMessage = "Grant Screen Recording in System Settings, then press Start again."
            return
        }

        let quality = jpegQuality
        let region = CGRect(x: regionX, y: regionY, width: regionWidth, height: regionHeight)
        let mode = captureMode
        let frameRate = fps
        let maxW = maxWidth

        stream.clientCountChanged = { [weak self] count in
            Task { @MainActor in self?.clientCount = count }
        }

        do {
            try await capture.start(
                mode: mode,
                region: region,
                fps: frameRate,
                maxWidth: maxW
            ) { [weak self] cgImage in
                guard let self else { return }
                if let data = JPEGEncoder.encode(cgImage: cgImage, quality: CGFloat(quality)) {
                    self.stream.publish(data)
                }
            }
            try server.start(port: UInt16(port), stream: stream)
            localURLs = NetworkInterfaces.allLocalURLs(port: port)
            isStreaming = true
            statusMessage = localURLs.isEmpty ? "Streaming on localhost only" : "Streaming"
        } catch {
            await capture.stop()
            server.stop()
            statusMessage = "Error: \(error.localizedDescription)"
            isStreaming = false
        }
    }

    func stop() async {
        await capture.stop()
        server.stop()
        stream.clientCountChanged = nil
        clientCount = 0
        isStreaming = false
        statusMessage = "Idle"
    }
}
