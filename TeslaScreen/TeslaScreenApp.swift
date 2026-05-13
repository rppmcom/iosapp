import SwiftUI

@main
struct TeslaScreenApp: App {
    @StateObject private var state = AppState()

    var body: some Scene {
        WindowGroup("Tesla Screen") {
            ContentView()
                .environmentObject(state)
        }
        .windowResizability(.contentSize)
    }
}
