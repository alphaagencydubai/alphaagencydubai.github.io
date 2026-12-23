// Ilya Taboukhi · Round trip, release 1.0 · 23 December 2026
// On macOS: swift format.swift > apple.json
import Foundation
let locales = ["fa-IR","ar-AE","ar-SA","ar-EG","ur-PK","tr-TR","it-IT","de-CH","en-CA","fr-CA","fr-FR","en-IN","bn-BD","en-GB","en-US","ja-JP"]
var out: [String:[String:String]] = [:]
for id in locales {
    let f = NumberFormatter()
    f.locale = Locale(identifier: id)
    f.numberStyle = .decimal
    f.usesGroupingSeparator = true
    f.maximumFractionDigits = 0
    for n in [12345678,12345679] {
        guard let display = f.string(from: NSNumber(value: n)) else { fatalError(id) }
        out[id, default: [:]][String(n)] = display
    }
}
let json = try JSONSerialization.data(withJSONObject: out, options: [.prettyPrinted, .sortedKeys])
print(String(decoding: json, as: UTF8.self))
