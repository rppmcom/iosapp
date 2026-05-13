import SwiftUI

struct ContentView: View {
    @EnvironmentObject var state: AppState

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Tesla Screen").font(.title2).bold()
            Text("Stream your Mac display to any browser on the same Wi-Fi.")
                .font(.callout).foregroundStyle(.secondary)

            Picker("Capture", selection: $state.captureMode) {
                ForEach(CaptureMode.allCases) { mode in
                    Text(mode.rawValue).tag(mode)
                }
            }
            .pickerStyle(.segmented)
            .disabled(state.isStreaming)

            if state.captureMode == .region {
                regionFields
            }

            HStack(spacing: 16) {
                Stepper("FPS \(state.fps)", value: $state.fps, in: 5...30)
                    .disabled(state.isStreaming)
                Stepper("Max width \(state.maxWidth)", value: $state.maxWidth, in: 640...2560, step: 160)
                    .disabled(state.isStreaming)
                Stepper("Port \(state.port)", value: $state.port, in: 1024...65535)
                    .disabled(state.isStreaming)
            }

            HStack {
                Text("Quality")
                Slider(value: $state.jpegQuality, in: 0.2...0.95)
                    .disabled(state.isStreaming)
                Text("\(Int(state.jpegQuality * 100))%")
                    .monospacedDigit().frame(width: 40, alignment: .trailing)
            }

            HStack {
                Button(state.isStreaming ? "Stop" : "Start") {
                    Task {
                        if state.isStreaming { await state.stop() } else { await state.start() }
                    }
                }
                .keyboardShortcut(.defaultAction)
                .controlSize(.large)

                Text(state.statusMessage)
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
                Spacer()
                if state.isStreaming {
                    Label("\(state.clientCount)", systemImage: "person.fill")
                        .foregroundStyle(.secondary)
                }
            }

            if state.isStreaming, let primary = state.localURLs.first {
                Divider()
                HStack(alignment: .top, spacing: 16) {
                    if let qr = QRCode.image(from: primary) {
                        Image(nsImage: qr)
                            .interpolation(.none)
                            .resizable()
                            .frame(width: 180, height: 180)
                            .background(Color.white)
                    }
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Open in Tesla browser:").font(.headline)
                        ForEach(state.localURLs, id: \.self) { url in
                            Text(url)
                                .textSelection(.enabled)
                                .font(.system(.body, design: .monospaced))
                        }
                        Text("Tip: in the Tesla browser, tap the image to enter fullscreen.")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                    Spacer()
                }
            }
        }
        .padding(20)
        .frame(width: 600)
    }

    private var regionFields: some View {
        Grid(alignment: .leading, horizontalSpacing: 10, verticalSpacing: 6) {
            GridRow {
                Text("X").frame(width: 18, alignment: .leading)
                TextField("", value: $state.regionX, format: .number).frame(width: 80)
                Text("Y").frame(width: 18, alignment: .leading)
                TextField("", value: $state.regionY, format: .number).frame(width: 80)
                Spacer()
            }
            GridRow {
                Text("W").frame(width: 18, alignment: .leading)
                TextField("", value: $state.regionWidth, format: .number).frame(width: 80)
                Text("H").frame(width: 18, alignment: .leading)
                TextField("", value: $state.regionHeight, format: .number).frame(width: 80)
                Spacer()
            }
        }
        .textFieldStyle(.roundedBorder)
        .disabled(state.isStreaming)
    }
}
