"""
Fabrique les PDF de test du contrôle avant envoi (tests/controle-envoi.test.ts).

Chaque fichier sort d'un vrai logiciel, pas d'une structure écrite à la main :
  - Google Chrome (impression en PDF, mode sans tête) pour les documents
    « tapés » : lettre, liens, réponse de ChatGPT collée dans une page ;
  - PyMuPDF (MuPDF) pour les gestes qu'on veut piéger : rectangle noir posé
    sur du texte, vrai caviardage, enregistrement incrémentiel, pièce jointe,
    calque, script à l'ouverture.

Lancer depuis la racine du dépôt :  python3 tests/fixtures/controle/fabriquer.py
Les PDF produits sont commités : les tests n'exigent ni Chrome ni Python.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

import fitz  # PyMuPDF

ICI = os.path.dirname(os.path.abspath(__file__))
FIXTURES = os.path.dirname(ICI)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def imprimer(html: str, nom: str) -> str:
    """Imprime une page HTML en PDF avec Chrome, profil jetable."""
    sortie = os.path.join(ICI, nom)
    with tempfile.TemporaryDirectory() as tmp:
        source = os.path.join(tmp, "page.html")
        with open(source, "w", encoding="utf-8") as f:
            f.write(html)
        subprocess.run(
            [
                CHROME,
                "--headless",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--user-data-dir={os.path.join(tmp, 'profil')}",
                f"--print-to-pdf={sortie}",
                "file://" + source,
            ],
            check=True,
            capture_output=True,
        )
    return sortie


def page(titre: str, corps: str) -> str:
    return f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>{titre}</title>
<style>body{{font-family:Helvetica,Arial,sans-serif;font-size:12pt;margin:2cm}} .colle{{white-space:pre-wrap}}</style>
</head><body>{corps}</body></html>"""


# 1. Lettre ordinaire : aucune trace, un seul enregistrement.
LETTRE = page(
    "Offre de collaboration",
    """<p>Madame, Monsieur,</p>
<p>Nous vous remercions de votre demande du 12 octobre.</p>
<p>Montant convenu : 48 500 CHF hors taxes</p>
<p>Les prestations comprennent :</p>
<p>- la tenue de la comptabilité ;<br>- le bouclement annuel ;<br>- la déclaration fiscale.</p>
<p>Le détail figure sur notre site : <a href="https://www.admin.ch/gov/fr/accueil.html">www.admin.ch</a>.</p>
<p>Avec nos meilleures salutations,</p>
<p>Fiduciaire Exemple SA</p>""",
)
imprimer(LETTRE, "lettre.pdf")

# 2. Liens : campagne, identifiant de clic, lien réécrit par un filtre de
#    messagerie (adresse du destinataire comprise), adresse copiée de ChatGPT.
SAFELINKS = (
    "https://eur02.safelinks.protection.outlook.com/?url=https%3A%2F%2Fwww.estv.admin.ch%2F"
    "&data=05%7C02%7Cmarie.muster%40kanzlei-beispiel.ch%7C1a2b3c4d%7C0%7C0%7C638000000000000000"
    "&sdata=AbCdEf%3D&reserved=0"
)
LIENS = page(
    "Liens utiles",
    f"""<p>Madame, Monsieur,</p>
<p>Voici les liens annoncés :</p>
<p><a href="https://www.example.ch/offre?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=automne">Notre offre d'automne</a></p>
<p><a href="https://shop.example.com/produit/123?fbclid=IwAR0aBcDeFgHiJ">La fiche du produit</a></p>
<p><a href="{SAFELINKS.replace('&', '&amp;')}">Administration fédérale des contributions</a></p>
<p><a href="https://www.admin.ch/gov/fr/accueil.html">Portail de la Confédération</a></p>
<p>Source : https://fr.wikipedia.org/wiki/Caviardage?utm_source=chatgpt.com</p>""",
)
imprimer(LIENS, "liens.pdf")

# 3. Réponses réelles de ChatGPT (tests/fixtures/*.json) collées telles
#    quelles dans une page, puis imprimées : le geste de l'étudiant pressé.
for nom in ("chatgpt-devoir-markdown", "chatgpt-recherche-sources"):
    with open(os.path.join(FIXTURES, f"{nom}.json"), encoding="utf-8") as f:
        texte = json.load(f)["texte"]
    echappe = texte.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    imprimer(page("Devoir", f'<div class="colle">{echappe}</div>'), f"{nom}.pdf")

# 4. Faux caviardage : un rectangle noir dessiné sur le numéro AVS.
doc = fitz.open(os.path.join(ICI, "lettre.pdf"))
p = doc[0]
zone = p.search_for("48 500 CHF")[0]
p.draw_rect(zone + (-2, -2, 2, 2), color=(0, 0, 0), fill=(0, 0, 0))
doc.save(os.path.join(ICI, "faux-caviardage.pdf"))
doc.close()

# 5. Vrai caviardage : annotation de caviardage appliquée (texte retiré).
doc = fitz.open(os.path.join(ICI, "lettre.pdf"))
p = doc[0]
p.add_redact_annot(p.search_for("48 500 CHF")[0], fill=(0, 0, 0))
p.apply_redactions()
doc.save(os.path.join(ICI, "vrai-caviardage.pdf"), garbage=4, deflate=True)
doc.close()

# 6. Vrai caviardage MAIS enregistrement incrémentiel (« Enregistrer » au
#    lieu d'« Enregistrer sous ») : la version d'avant reste dans le fichier.
incr = os.path.join(ICI, "caviardage-incremental.pdf")
shutil.copy(os.path.join(ICI, "lettre.pdf"), incr)
doc = fitz.open(incr)
p = doc[0]
p.add_redact_annot(p.search_for("48 500 CHF")[0], fill=(0, 0, 0))
p.apply_redactions()
doc.saveIncr()
doc.close()

# 7. Fichier linéarisé (« optimisé pour le web ») : deux %%EOF, une seule version.
#    MuPDF 1.26 a abandonné l'écriture linéarisée ; on le signale sans échouer.
try:
    doc = fitz.open(os.path.join(ICI, "lettre.pdf"))
    doc.save(os.path.join(ICI, "lineaire.pdf"), linear=True)
    doc.close()
except Exception as e:  # noqa: BLE001
    print("linéarisation indisponible :", e, file=sys.stderr)

# 8. Structure : auteur, pièce jointe, calque, script à l'ouverture.
doc = fitz.open(os.path.join(ICI, "lettre.pdf"))
doc.set_metadata({"author": "Marie Muster", "title": "Offre de collaboration", "producer": "Skia/PDF", "creator": "Chromium"})
doc.embfile_add("salaires-2026.csv", b"nom;salaire\nMuster;98000\n", filename="salaires-2026.csv")
ocg = doc.add_ocg("Notes internes", on=False)
doc[0].insert_text((72, 760), "Note interne : client difficile", oc=ocg)
cat = doc.pdf_catalog()
js = doc.get_new_xref()
doc.update_object(js, "<< /S /JavaScript /JS (app.alert\\('Bonjour'\\);) >>")
doc.xref_set_key(cat, "OpenAction", f"{js} 0 R")
doc.save(os.path.join(ICI, "structure.pdf"))
doc.close()

print("ok")
