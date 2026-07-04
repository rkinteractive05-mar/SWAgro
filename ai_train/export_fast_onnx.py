import torch
from torchvision import models
import torch.nn as nn

num_classes = 2

model = models.mobilenet_v2 ()
model.classifier [1] = nn.Linear (model.last_channel, num_classes)

model.load_state_dict (torch.load ("sawi_fast.pth", map_location = "cpu"))
model.eval ()

dummy = torch.randn (1, 3, 224, 224)

torch.onnx.export (
    model,
    dummy,
    "sawi_fast.onnx",
    input_names = ["input"],
    output_names = ["output"],
    opset_version = 11
)

print ("ONNX exported successfully")