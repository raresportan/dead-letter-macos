import Cocoa
import WebKit
let app = NSApplication.shared
#if TEST
app.setActivationPolicy(.accessory)
#else
app.setActivationPolicy(.regular)
#endif
let m = NSMenu(), item = NSMenuItem(), sub = NSMenu()
m.addItem(item)
item.submenu = sub
sub.addItem(withTitle:"Full Screen",action:#selector(NSWindow.toggleFullScreen(_:)),keyEquivalent:"f").keyEquivalentModifierMask = [.control,.command]
sub.addItem(withTitle:"Minimize",action:#selector(NSWindow.miniaturize(_:)),keyEquivalent:"m")
sub.addItem(withTitle:"Quit DeadLetter",action:#selector(NSApplication.terminate(_:)),keyEquivalent:"q")
app.mainMenu = m
let frame = NSScreen.main!.visibleFrame
let width = min(frame.width*0.94, (frame.height-38)*1.6, 1600)
let window = NSWindow(contentRect:NSMakeRect(0,0,width,width/1.6),styleMask:[.titled,.closable,.miniaturizable,.resizable,.fullSizeContentView],backing:.buffered,defer:false)
window.titleVisibility = .hidden
window.titlebarAppearsTransparent = true
window.backgroundColor = .black
window.minSize = NSMakeSize(780,490)
window.contentAspectRatio = NSSize(width:16,height:10)
window.isReleasedWhenClosed = false
window.center()
let config = WKWebViewConfiguration()
config.mediaTypesRequiringUserActionForPlayback = .all
let web = WKWebView(frame:window.contentView!.bounds,configuration:config)
window.contentView = web
let url = Bundle.main.url(forResource:"deadletter",withExtension:"html")!
web.loadFileURL(url,allowingReadAccessTo:url.deletingLastPathComponent())
#if TEST
window.ignoresMouseEvents = true
window.orderBack(nil)
#else
window.makeKeyAndOrderFront(nil)
window.makeFirstResponder(web)
app.activate(ignoringOtherApps:true)
#endif
class Delegate:NSObject,NSApplicationDelegate {
 func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool {true}
}
let delegate = Delegate()
app.delegate = delegate
#if TEST
DispatchQueue.main.asyncAfter(deadline:.now()+4.0){
 web.evaluateJavaScript("window.report || window.stats || document.body.innerText"){ v,e in print(v as Any,e as Any)
 let cfg = WKSnapshotConfiguration()
 cfg.snapshotWidth = 1440
 web.takeSnapshot(with:cfg){ im,_ in
 try! NSBitmapImageRep(data:im!.tiffRepresentation!)!.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"check.png"))
 exit(0)
 }
 }
}
#endif
app.run()
