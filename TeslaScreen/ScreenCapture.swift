import Foundation
import ScreenCaptureKit
import CoreImage
import CoreMedia
import CoreVideo

actor ScreenCapture {
    private var stream: SCStream?
    private var output: FrameOutput?

    func start(
        mode: CaptureMode,
        region: CGRect,
        fps: Int,
        maxWidth: Int,
        onFrame: @escaping (CGImage) -> Void
    ) async throws {
        let content = try await SCShareableContent.excludingDesktopWindows(
            false, onScreenWindowsOnly: true
        )
        guard let display = content.displays.first else {
            throw NSError(
                domain: "TeslaScreen", code: 1,
                userInfo: [NSLocalizedDescriptionKey: "No display available for capture."]
            )
        }

        let filter = SCContentFilter(display: display, excludingWindows: [])
        let config = SCStreamConfiguration()

        // Buffer dimensions. We always capture the full display, then crop in software
        // for region mode. macOS 14+ could use sourceRect for a tighter pipeline, but
        // cropping a downscaled CIImage is cheap and keeps the code paths uniform.
        let displayW = display.width
        let displayH = display.height
        let bufferW = min(displayW, maxWidth)
        let bufferH = max(1, displayH * bufferW / max(displayW, 1))

        config.width = bufferW
        config.height = bufferH
        config.pixelFormat = kCVPixelFormatType_32BGRA
        config.minimumFrameInterval = CMTime(value: 1, timescale: Int32(max(1, fps)))
        config.queueDepth = 5
        config.showsCursor = true

        let cropRect: CGRect?
        switch mode {
        case .fullDisplay:
            cropRect = nil
        case .region:
            // Translate region (in display points) to buffer pixel space.
            let scaleX = CGFloat(bufferW) / CGFloat(max(displayW, 1))
            let scaleY = CGFloat(bufferH) / CGFloat(max(displayH, 1))
            let scaled = CGRect(
                x: region.minX * scaleX,
                y: region.minY * scaleY,
                width: region.width * scaleX,
                height: region.height * scaleY
            ).integral
            cropRect = scaled.intersection(CGRect(x: 0, y: 0, width: bufferW, height: bufferH))
        }

        let stream = SCStream(filter: filter, configuration: config, delegate: nil)
        let output = FrameOutput(cropRect: cropRect, onFrame: onFrame)
        try stream.addStreamOutput(
            output, type: .screen,
            sampleHandlerQueue: DispatchQueue(label: "tesla.capture", qos: .userInitiated)
        )
        try await stream.startCapture()
        self.stream = stream
        self.output = output
    }

    func stop() async {
        if let stream {
            try? await stream.stopCapture()
        }
        stream = nil
        output = nil
    }
}

private final class FrameOutput: NSObject, SCStreamOutput {
    let cropRect: CGRect?
    let onFrame: (CGImage) -> Void
    let ciContext = CIContext(options: [.useSoftwareRenderer: false])

    init(cropRect: CGRect?, onFrame: @escaping (CGImage) -> Void) {
        self.cropRect = cropRect
        self.onFrame = onFrame
    }

    func stream(
        _ stream: SCStream,
        didOutputSampleBuffer sampleBuffer: CMSampleBuffer,
        of type: SCStreamOutputType
    ) {
        guard type == .screen,
              CMSampleBufferIsValid(sampleBuffer),
              let pixelBuffer = CMSampleBufferGetImageBuffer(sampleBuffer) else { return }

        // Skip frames that the system flagged as not "complete" (idle/duplicate).
        if let attachments = CMSampleBufferGetSampleAttachmentsArray(sampleBuffer, createIfNecessary: false) as? [[SCStreamFrameInfo: Any]],
           let info = attachments.first,
           let status = info[.status] as? Int,
           SCFrameStatus(rawValue: status) != .complete {
            return
        }

        let source = CIImage(cvPixelBuffer: pixelBuffer)
        let image: CIImage
        if let crop = cropRect {
            // CIImage origin is bottom-left, the capture buffer origin is top-left.
            let h = source.extent.height
            let flipped = CGRect(
                x: crop.minX,
                y: h - crop.maxY,
                width: crop.width,
                height: crop.height
            )
            image = source.cropped(to: flipped)
                .transformed(by: CGAffineTransform(translationX: -flipped.minX, y: -flipped.minY))
        } else {
            image = source
        }

        guard let cgImage = ciContext.createCGImage(image, from: image.extent) else { return }
        onFrame(cgImage)
    }
}
