"""Simple helper to convert the HTML CV to a PDF file.

Requires `pdfkit` and a wkhtmltopdf binary installed on your system. On
Ubuntu/Debian you can usually do:

    sudo apt install wkhtmltopdf
    pip install pdfkit

Then run this script from the project root:

    python generate_cv_pdf.py

It will read `leni.html` and write `leni.pdf` in the same directory.
"""

import os
import sys

try:
    import pdfkit
except ImportError:
    sys.exit("pdfkit is not installed. Run `pip install pdfkit` and ensure wkhtmltopdf is available.")

INPUT = "leni.html"
OUTPUT = "leni.pdf"

if not os.path.exists(INPUT):
    sys.exit(f"Input file {INPUT!r} does not exist in the current directory.")

print(f"Converting {INPUT} → {OUTPUT}...")

# you can pass configuration if wkhtmltopdf is not on PATH
# config = pdfkit.configuration(wkhtmltopdf='/usr/local/bin/wkhtmltopdf')
# pdfkit.from_file(INPUT, OUTPUT, configuration=config)

pdfkit.from_file(INPUT, OUTPUT)

print("Done. Open the PDF in a browser or place it on your site.")
