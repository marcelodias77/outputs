(() => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'lightning-overlay');
  svg.setAttribute('viewBox', '0 0 1920 1080');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <linearGradient id="orange-ribbon" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff8b24" stop-opacity="0"/>
        <stop offset=".22" stop-color="#ff9d37" stop-opacity=".6"/>
        <stop offset=".5" stop-color="#ff6500" stop-opacity=".95"/>
        <stop offset=".78" stop-color="#ffb24f" stop-opacity=".58"/>
        <stop offset="1" stop-color="#ff8b24" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="orange-edge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff9d37" stop-opacity="0"/>
        <stop offset=".45" stop-color="#ffb44f"/>
        <stop offset=".55" stop-color="#ff6810"/>
        <stop offset="1" stop-color="#ff9d37" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="warm-glow">
        <stop offset="0" stop-color="#ff7818" stop-opacity=".28"/>
        <stop offset="1" stop-color="#ff7818" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="wave-group wave-one">
      <ellipse class="wave-aura" cx="610" cy="190" rx="610" ry="180"/>
      <path class="wave-ribbon" d="M-80 185 C160 345 340 82 575 166 C795 245 841 355 1070 240 C1300 125 1474 82 1665 188 C1802 265 1908 255 2010 166 L2010 258 C1840 358 1764 337 1625 278 C1425 192 1290 241 1100 325 C883 422 784 324 550 258 C334 197 155 440 -80 292 Z"/>
      <path class="wave-glow" d="M-80 235 C160 395 340 132 575 216 C795 295 841 405 1070 290 C1300 175 1474 132 1665 238 C1802 315 1908 305 2010 216"/>
      <path class="wave-edge" d="M-80 225 C160 385 340 122 575 206 C795 285 841 395 1070 280 C1300 165 1474 122 1665 228 C1802 305 1908 295 2010 206"/>
      <path class="wave-highlight" d="M-80 210 C160 370 340 107 575 191 C795 270 841 380 1070 265 C1300 150 1474 107 1665 213 C1802 290 1908 280 2010 191"/>
      <path class="wave-sheen" d="M-55 263 C165 354 350 180 570 235 S900 382 1085 306 S1370 172 1640 260 S1875 320 1985 251"/>
    </g>
    <g class="wave-group wave-two">
      <ellipse class="wave-aura" cx="1360" cy="565" rx="720" ry="210"/>
      <path class="wave-ribbon" d="M-90 585 C150 488 278 655 478 696 C700 741 810 485 1020 518 C1226 550 1268 731 1460 676 C1656 620 1798 485 2010 560 L2010 665 C1796 595 1670 750 1474 773 C1260 799 1198 627 1010 612 C812 596 700 836 455 790 C236 748 116 593 -90 690 Z"/>
      <path class="wave-glow" d="M-90 630 C150 533 278 700 478 741 C700 786 810 530 1020 563 C1226 595 1268 776 1460 721 C1656 665 1798 530 2010 605"/>
      <path class="wave-edge" d="M-90 620 C150 523 278 690 478 731 C700 776 810 520 1020 553 C1226 585 1268 766 1460 711 C1656 655 1798 520 2010 595"/>
      <path class="wave-highlight" d="M-90 606 C150 509 278 676 478 717 C700 762 810 506 1020 539 C1226 571 1268 752 1460 697 C1656 641 1798 506 2010 581"/>
      <path class="wave-sheen" d="M-70 661 C140 568 285 725 480 765 S790 566 1005 600 S1268 807 1465 757 S1780 566 1995 642"/>
    </g>
    <g class="wave-group wave-three">
      <ellipse class="wave-aura" cx="610" cy="990" rx="760" ry="170"/>
      <path class="wave-ribbon" d="M-90 890 C120 820 275 888 430 970 C608 1063 770 1086 930 994 C1128 881 1265 836 1450 904 C1656 979 1797 1090 2010 954 L2010 1060 C1796 1174 1638 1055 1436 1004 C1250 957 1134 1009 958 1081 C753 1164 583 1135 405 1055 C236 979 116 913 -90 1000 Z"/>
      <path class="wave-glow" d="M-90 935 C120 865 275 933 430 1015 C608 1108 770 1131 930 1039 C1128 926 1265 881 1450 949 C1656 1024 1797 1135 2010 999"/>
      <path class="wave-edge" d="M-90 925 C120 855 275 923 430 1005 C608 1098 770 1121 930 1029 C1128 916 1265 871 1450 939 C1656 1014 1797 1125 2010 989"/>
      <path class="wave-highlight" d="M-90 912 C120 842 275 910 430 992 C608 1085 770 1108 930 1016 C1128 903 1265 858 1450 926 C1656 1001 1797 1112 2010 976"/>
      <path class="wave-sheen" d="M-70 968 C130 901 280 963 436 1041 S770 1152 935 1060 S1264 903 1458 965 S1800 1125 1990 1020"/>
    </g>
    <g class="bubbles">
      <circle cx="290" cy="180" r="32"/><circle cx="450" cy="252" r="17"/><circle cx="755" cy="205" r="27"/>
      <circle cx="1090" cy="575" r="24"/><circle cx="1280" cy="674" r="40"/><circle cx="1570" cy="555" r="18"/>
      <circle cx="420" cy="920" r="28"/><circle cx="690" cy="1010" r="15"/><circle cx="1760" cy="925" r="35"/>
    </g>`;
  document.body.prepend(svg);
})();
