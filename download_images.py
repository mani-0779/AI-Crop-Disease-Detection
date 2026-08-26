from icrawler.builtin import BingImageCrawler
import os

# List of diseases (must match your class_names)
diseases = [
    "Healthy crop leaf",
    "Powdery Mildew leaf",
    "Leaf Rust crop",
    "Bacterial Blight plant",
    "Downy Mildew leaf",
    "Anthracnose crop",
    "Early Blight leaf",
    "Late Blight leaf",
    "Septoria Leaf Spot plant",
    "Fusarium Wilt plant",
    "Cercospora Leaf Spot leaf",
    "Root Rot plant",
    "Mosaic Virus leaf",
    "Smut disease crop",
    "Black Spot leaf",
    "Leaf Curl plant"
]

base_dir = "dataset/train"

for disease in diseases:
    folder_name = disease.replace(" ", "_")
    save_path = os.path.join(base_dir, folder_name)

    os.makedirs(save_path, exist_ok=True)

    print(f"Downloading images for {disease}...")

    crawler = BingImageCrawler(storage={'root_dir': save_path})
    crawler.crawl(keyword=disease, max_num=20)

print("Download Complete ✅")