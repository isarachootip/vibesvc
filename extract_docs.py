import pandas as pd
from docx import Document
import os

def extract_docx(file_path):
    print(f"Extracting docx: {file_path}")
    try:
        doc = Document(file_path)
        text = []
        for para in doc.paragraphs:
            text.append(para.text)
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    text.append(cell.text)
        
        output_file = f"{os.path.basename(file_path)}.txt"
        with open(output_file, "w", encoding="utf-8") as f:
            f.write("\n".join(text))
        print(f"Saved to {output_file}")
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

def extract_xlsx(file_path):
    print(f"Extracting xlsx: {file_path}")
    try:
        df = pd.read_excel(file_path, sheet_name=None)
        output_file = f"{os.path.basename(file_path)}.txt"
        with open(output_file, "w", encoding="utf-8") as f:
            for sheet_name, sheet_data in df.items():
                f.write(f"--- Sheet: {sheet_name} ---\n")
                f.write(sheet_data.to_string())
                f.write("\n\n")
        print(f"Saved to {output_file}")
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

if __name__ == "__main__":
    files = [
        r"C:\2026\svc\Chart_and_Diagram_updated.xlsx",
        r"C:\2026\svc\CNG-SOW2026040_CDS_POS_Offline_v1_00_FINAL.docx",
        r"C:\2026\svc\FDD_CDS_POS_Offline_ServiceCenter_v1.00.docx",
        r"C:\2026\svc\DFD_CDS_POS_Offline_ServiceCenter_v1.00_1.docx"
    ]
    for file in files:
        if file.endswith('.docx'):
            extract_docx(file)
        elif file.endswith('.xlsx'):
            extract_xlsx(file)
