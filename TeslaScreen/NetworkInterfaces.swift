import Foundation
import Darwin

enum NetworkInterfaces {
    /// Returns http URLs for every active IPv4 interface that isn't loopback,
    /// so users can pick the one their Tesla can reach.
    static func allLocalURLs(port: Int) -> [String] {
        var urls: [String] = []
        var head: UnsafeMutablePointer<ifaddrs>? = nil
        guard getifaddrs(&head) == 0, let first = head else { return urls }
        defer { freeifaddrs(head) }

        var cursor: UnsafeMutablePointer<ifaddrs>? = first
        while let cur = cursor {
            defer { cursor = cur.pointee.ifa_next }

            let flags = Int32(cur.pointee.ifa_flags)
            guard (flags & (IFF_UP | IFF_RUNNING)) == (IFF_UP | IFF_RUNNING),
                  (flags & IFF_LOOPBACK) == 0,
                  let addrPtr = cur.pointee.ifa_addr else { continue }
            guard addrPtr.pointee.sa_family == UInt8(AF_INET) else { continue }

            var host = [CChar](repeating: 0, count: Int(NI_MAXHOST))
            let result = getnameinfo(
                addrPtr,
                socklen_t(addrPtr.pointee.sa_len),
                &host, socklen_t(host.count),
                nil, 0,
                NI_NUMERICHOST
            )
            guard result == 0 else { continue }
            let address = String(cString: host)
            if !address.isEmpty && address != "0.0.0.0" {
                urls.append("http://\(address):\(port)/")
            }
        }
        return urls
    }
}
