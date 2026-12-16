import Vision
import CoreImage
import Foundation
let a=CommandLine.arguments
let img=CIImage(contentsOf:URL(fileURLWithPath:a[1]))!
let h=VNImageRequestHandler(ciImage:img)
let r=VNGenerateForegroundInstanceMaskRequest()
try h.perform([r])
let o=r.results!.first!
let b=try o.generateMaskedImage(ofInstances:o.allInstances,from:h,croppedToInstancesExtent:false)
let c=CIContext()
try c.writePNGRepresentation(of:CIImage(cvPixelBuffer:b),to:URL(fileURLWithPath:a[2]),format:.RGBA8,colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!)
