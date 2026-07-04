import torch
import torch.nn as nn

class SimpleModel (nn.Module):
    def __init__ (self):
        super ().__init__()
        self.fc = nn.Linear (224*224*3, 2)

    def forward (self, x):
        x = x.view (x.size (0), -1)
        return self.fc (x)

model = SimpleModel ()
model.eval ()

dummy = torch.randn (1, 3, 224, 224)

torch.onnx.export (
    model,
    dummy,
    "backend/model/plant_model.onnx",
    input_names = ["input"],
    output_names = ["output"],
    opset_version = 11
)

print ("ONNX model created successfully.")