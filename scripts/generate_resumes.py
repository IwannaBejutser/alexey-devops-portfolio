from pathlib import Path
from shutil import copy2

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf"
PUBLIC = ROOT / "public" / "resume"
OUTPUT.mkdir(parents=True, exist_ok=True)
PUBLIC.mkdir(parents=True, exist_ok=True)

pdfmetrics.registerFont(TTFont("ResumeSansEN", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("ResumeSansBoldEN", r"C:\Windows\Fonts\arialbd.ttf"))
pdfmetrics.registerFont(TTFont("ResumeSansRU", r"C:\Windows\Fonts\segoeui.ttf"))
pdfmetrics.registerFont(TTFont("ResumeSansBoldRU", r"C:\Windows\Fonts\segoeuib.ttf"))

INK = colors.HexColor("#1A1814")
MUTED = colors.HexColor("#625F58")
PAPER = colors.HexColor("#F8F6F0")
ACCENT = colors.HexColor("#3D7A28")
LINE = colors.HexColor("#D8D4CB")


COPY = {
    "en": {
        "filename": "alexey-resume-en.pdf",
        "role": "JUNIOR DEVOPS ENGINEER",
        "updated": "UPDATED / JULY 2026",
        "summary_title": "PROFILE",
        "summary": (
            "Junior DevOps engineer with a frontend development background. "
            "Focused on Linux infrastructure, networking, monitoring, automation "
            "and systematic troubleshooting."
        ),
        "project_title": "FEATURED PROJECT",
        "project_name": "Linux Homelab Infrastructure",
        "project_body": (
            "Built a multi-node virtual Linux environment with an isolated network "
            "and a Linux router between NAT and internal hosts. Configured SSH key "
            "authentication, DNS, Nginx, FTP, SMB, NFS and NTP. Deployed Zabbix "
            "Server with PostgreSQL, connected monitored agents and diagnosed routing, "
            "DNS, firewall, SSH and service failures."
        ),
        "core_title": "CORE",
        "core": "Linux / Git / Networking / SSH / Nginx / Docker",
        "applied_title": "APPLIED IN LABS",
        "applied": "Zabbix / PostgreSQL / VMware / DNS / NFS / SMB",
        "learning_title": "LEARNING NOW",
        "learning": "Ansible / CI/CD / Kubernetes fundamentals",
        "background_title": "BACKGROUND",
        "background": (
            "Frontend development with JavaScript, React, HTML and CSS/SCSS. "
            "This experience provides a practical understanding of applications "
            "from the developer perspective."
        ),
        "languages_title": "LANGUAGES",
        "languages": "Russian - native / English - working proficiency",
        "status_title": "STATUS",
        "status": "Open to junior DevOps and infrastructure opportunities",
        "links_title": "CONTACT",
        "github_label": "GitHub profile",
    },
    "ru": {
        "filename": "alexey-resume-ru.pdf",
        "role": "JUNIOR DEVOPS ENGINEER",
        "updated": "ОБНОВЛЕНО / ИЮЛЬ 2026",
        "summary_title": "ПРОФИЛЬ",
        "summary": (
            "Junior DevOps-инженер с опытом фронтенд-разработки. "
            "Фокусируюсь на Linux-инфраструктуре, сетях, мониторинге, "
            "автоматизации и системной диагностике."
        ),
        "project_title": "КЛЮЧЕВОЙ ПРОЕКТ",
        "project_name": "Linux Homelab Infrastructure",
        "project_body": (
            "Построил многоузловую виртуальную Linux-среду с изолированной сетью "
            "и Linux-маршрутизатором между NAT и внутренними хостами. Настроил SSH "
            "по ключам, DNS, Nginx, FTP, SMB, NFS и NTP. Развернул Zabbix Server "
            "с PostgreSQL, подключил агенты мониторинга и диагностировал сбои "
            "маршрутизации, DNS, фаервола, SSH и сервисов."
        ),
        "core_title": "ОСНОВА",
        "core": "Linux / Git / Сети / SSH / Nginx / Docker",
        "applied_title": "ПРИМЕНЕНО В LAB",
        "applied": "Zabbix / PostgreSQL / VMware / DNS / NFS / SMB",
        "learning_title": "ИЗУЧАЮ СЕЙЧАС",
        "learning": "Ansible / CI/CD / основы Kubernetes",
        "background_title": "ОПЫТ",
        "background": (
            "Фронтенд-разработка на JavaScript и React, работа с HTML и CSS/SCSS. "
            "Этот опыт даёт практическое понимание приложений со стороны разработчика."
        ),
        "languages_title": "ЯЗЫКИ",
        "languages": "Русский - родной / Английский - рабочий уровень",
        "status_title": "СТАТУС",
        "status": "Открыт к junior DevOps и инфраструктурным позициям",
        "links_title": "КОНТАКТЫ",
        "github_label": "Профиль GitHub",
    },
}


def make_styles(language: str):
    base = getSampleStyleSheet()
    suffix = language.upper()
    regular = f"ResumeSans{suffix}"
    bold = f"ResumeSansBold{suffix}"
    return {
        "name": ParagraphStyle(
            "Name",
            parent=base["Normal"],
            fontName=bold,
            fontSize=25,
            leading=28,
            textColor=INK,
            spaceAfter=2,
        ),
        "role": ParagraphStyle(
            "Role",
            parent=base["Normal"],
            fontName=bold,
            fontSize=8.5,
            leading=11,
            tracking=1.2,
            textColor=ACCENT,
        ),
        "updated": ParagraphStyle(
            "Updated",
            parent=base["Normal"],
            fontName=regular,
            fontSize=7.5,
            leading=10,
            alignment=TA_RIGHT,
            textColor=MUTED,
        ),
        "section": ParagraphStyle(
            "Section",
            parent=base["Normal"],
            fontName=bold,
            fontSize=8,
            leading=10,
            tracking=0.8,
            textColor=ACCENT,
            spaceAfter=5,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["Normal"],
            fontName=regular,
            fontSize=9.2,
            leading=13.2,
            textColor=INK,
        ),
        "muted": ParagraphStyle(
            "Muted",
            parent=base["Normal"],
            fontName=regular,
            fontSize=8.5,
            leading=12.2,
            textColor=MUTED,
        ),
        "project": ParagraphStyle(
            "Project",
            parent=base["Normal"],
            fontName=bold,
            fontSize=13,
            leading=16,
            textColor=INK,
            spaceAfter=5,
        ),
        "link": ParagraphStyle(
            "Link",
            parent=base["Normal"],
            fontName=regular,
            fontSize=8,
            leading=11.5,
            textColor=INK,
        ),
        "footer": ParagraphStyle(
            "Footer",
            parent=base["Normal"],
            fontName=regular,
            fontSize=7,
            leading=9,
            textColor=MUTED,
        ),
    }


def section(title, body, styles, muted=False):
    return [
        Paragraph(title, styles["section"]),
        Paragraph(body, styles["muted"] if muted else styles["body"]),
    ]


def build_resume(language: str):
    text = COPY[language]
    styles = make_styles(language)
    regular_font = f"ResumeSans{language.upper()}"
    path = OUTPUT / text["filename"]
    doc = SimpleDocTemplate(
        str(path),
        pagesize=A4,
        rightMargin=15 * mm,
        leftMargin=15 * mm,
        topMargin=14 * mm,
        bottomMargin=13 * mm,
        title=f"Alexey - {text['role']}",
        author="Alexey",
    )

    header = Table(
        [
            [
                [Paragraph("ALEXEY", styles["name"]), Paragraph(text["role"], styles["role"])],
                Paragraph(text["updated"], styles["updated"]),
            ]
        ],
        colWidths=[125 * mm, 40 * mm],
    )
    header.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))

    contact = Table(
        [[
            Paragraph('<link href="mailto:jutserjutserov@gmail.com">jutserjutserov@gmail.com</link>', styles["link"]),
            Paragraph('<link href="https://github.com/IwannaBejutser">github.com/IwannaBejutser</link>', styles["link"]),
            Paragraph('<link href="https://t.me/pouuop">t.me/pouuop</link>', styles["link"]),
        ]],
        colWidths=[57 * mm, 57 * mm, 51 * mm],
    )
    contact.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 3), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))

    skills = Table(
        [[
            section(text["core_title"], text["core"], styles),
            section(text["applied_title"], text["applied"], styles),
            section(text["learning_title"], text["learning"], styles),
        ]],
        colWidths=[55 * mm, 55 * mm, 55 * mm],
    )
    skills.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 7), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))

    detail = Table(
        [[
            section(text["background_title"], text["background"], styles, muted=True),
            [
                *section(text["languages_title"], text["languages"], styles),
                Spacer(1, 5 * mm),
                *section(text["status_title"], text["status"], styles),
            ],
        ]],
        colWidths=[103 * mm, 62 * mm],
    )
    detail.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (0, 0), 10), ("LEFTPADDING", (1, 0), (1, 0), 10), ("LINEBEFORE", (1, 0), (1, 0), 0.6, LINE), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))

    story = [
        header,
        Spacer(1, 5 * mm),
        HRFlowable(width="100%", thickness=1.2, color=ACCENT),
        Spacer(1, 5 * mm),
        contact,
        Spacer(1, 8 * mm),
        *section(text["summary_title"], text["summary"], styles),
        Spacer(1, 8 * mm),
        HRFlowable(width="100%", thickness=0.6, color=LINE),
        Spacer(1, 7 * mm),
        skills,
        Spacer(1, 8 * mm),
        HRFlowable(width="100%", thickness=0.6, color=LINE),
        Spacer(1, 7 * mm),
        Paragraph(text["project_title"], styles["section"]),
        Paragraph(text["project_name"], styles["project"]),
        Paragraph(text["project_body"], styles["muted"]),
        Spacer(1, 8 * mm),
        HRFlowable(width="100%", thickness=0.6, color=LINE),
        Spacer(1, 7 * mm),
        detail,
    ]

    def draw_page(canvas, _doc):
        canvas.saveState()
        canvas.setFillColor(PAPER)
        canvas.rect(0, 0, A4[0], A4[1], fill=1, stroke=0)
        canvas.setStrokeColor(LINE)
        canvas.line(15 * mm, 10 * mm, A4[0] - 15 * mm, 10 * mm)
        canvas.setFont(regular_font, 7)
        canvas.setFillColor(MUTED)
        canvas.drawString(15 * mm, 6.5 * mm, "ALEXEY / DEVOPS")
        canvas.drawRightString(A4[0] - 15 * mm, 6.5 * mm, f"01 / 01")
        canvas.restoreState()

    doc.build(story, onFirstPage=draw_page, onLaterPages=draw_page)
    copy2(path, PUBLIC / text["filename"])
    return path


if __name__ == "__main__":
    for lang in ("en", "ru"):
        print(build_resume(lang))
