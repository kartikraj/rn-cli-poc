/**
 * NativeToastModule.swift — TurboModule (interop layer).
 * Presents a UIAlertController as the iOS equivalent of a Toast.
 */

import UIKit

@objc(NativeToast)
class NativeToastModule: NSObject {

  @objc static func requiresMainQueueSetup() -> Bool { false }

  @objc func showNativeToast(_ message: String) {
    DispatchQueue.main.async {
      // Modern iOS 15+ key window retrieval — UIWindowScene.keyWindow requires iOS 15+.
      // Deployment target is 15.1, so no @available guard is needed.
      let windowScene = UIApplication.shared.connectedScenes
        .first(where: { $0.activationState == .foregroundActive }) as? UIWindowScene

      guard var topVC = windowScene?.keyWindow?.rootViewController else { return }

      // Walk to the topmost presented controller so the alert appears above any modals.
      while let presented = topVC.presentedViewController {
        topVC = presented
      }

      let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
      alert.addAction(UIAlertAction(title: "OK", style: .default))
      topVC.present(alert, animated: true)
    }
  }
}
