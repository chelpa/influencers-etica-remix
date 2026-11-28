/* ============================ DATOS ============================ */
const CARD_ICON_SVG = {"filtracion": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"21\" y=\"4\" width=\"21\" height=\"34\" rx=\"3.5\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <rect x=\"24.5\" y=\"8.5\" width=\"14\" height=\"21\" fill=\"#fbe2de\"/>\n    <path d=\"M 21 20 L 29 14 L 26 22 L 34 17 L 42 25\" fill=\"none\" stroke=\"#e0483b\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <rect x=\"13\" y=\"33\" width=\"9\" height=\"7\" rx=\"1\" fill=\"#fbe2de\" stroke=\"#e0483b\" stroke-width=\"1.6\" transform=\"rotate(-12 17.5 36.5)\"/>\n    <rect x=\"19\" y=\"38\" width=\"9\" height=\"7\" rx=\"1\" fill=\"#fbe2de\" stroke=\"#e0483b\" stroke-width=\"1.6\" transform=\"rotate(8 23.5 41.5)\"/>\n    <rect x=\"30\" y=\"39\" width=\"9\" height=\"7\" rx=\"1\" fill=\"#fbe2de\" stroke=\"#e0483b\" stroke-width=\"1.6\" transform=\"rotate(-6 34.5 42.5)\"/>\n    <path d=\"M 46 9 L 51 18 L 41 18 Z\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <text x=\"46\" y=\"16.8\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"4.2\" font-weight=\"700\" fill=\"#fbf6ea\">!</text>\n    </svg>", "funa": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"44.5\" y1=\"18.0\" x2=\"49.5\" y2=\"18.0\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"40.69238815542512\" y1=\"27.192388155425117\" x2=\"44.22792206135786\" y2=\"30.727922061357855\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"31.5\" y1=\"31.0\" x2=\"31.5\" y2=\"36.0\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"22.307611844574883\" y1=\"27.19238815542512\" x2=\"18.772077938642145\" y2=\"30.72792206135786\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"18.5\" y1=\"18.0\" x2=\"13.5\" y2=\"18.000000000000004\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"22.30761184457488\" y1=\"8.807611844574883\" x2=\"18.77207793864214\" y2=\"5.272077938642145\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"31.499999999999996\" y1=\"5.0\" x2=\"31.499999999999996\" y2=\"0.0\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"40.692388155425114\" y1=\"8.80761184457488\" x2=\"44.22792206135785\" y2=\"5.272077938642141\" stroke=\"#e0483b\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"6\" width=\"15\" height=\"24\" rx=\"3\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/><circle cx=\"11.5\" cy=\"30\" r=\"3.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 7.0 39.5 Q 7.0 33.5 11.5 33.5 Q 16.0 33.5 16.0 39.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"11.5\" y1=\"34\" x2=\"23.5\" y2=\"24\" stroke=\"#e0483b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"51.5\" cy=\"30\" r=\"3.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 47.0 39.5 Q 47.0 33.5 51.5 33.5 Q 56.0 33.5 56.0 39.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"51.5\" y1=\"34\" x2=\"39.5\" y2=\"24\" stroke=\"#e0483b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"17.5\" cy=\"30\" r=\"3.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 13.0 39.5 Q 13.0 33.5 17.5 33.5 Q 22.0 33.5 22.0 39.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"17.5\" y1=\"34\" x2=\"25.9\" y2=\"24\" stroke=\"#e0483b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"30\" r=\"3.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 41.0 39.5 Q 41.0 33.5 45.5 33.5 Q 50.0 33.5 50.0 39.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"45.5\" y1=\"34\" x2=\"37.1\" y2=\"24\" stroke=\"#e0483b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>", "suplantacion": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"27\" cy=\"16\" r=\"7\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 18.5 34 Q 18.5 23 27 23 Q 35.5 23 35.5 34\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><g opacity=\"0.45\"><circle cx=\"38\" cy=\"20\" r=\"7\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 29.5 38 Q 29.5 27 38 27 Q 46.5 27 46.5 38\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/></g><ellipse cx=\"47\" cy=\"12\" rx=\"6\" ry=\"4\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\"/><circle cx=\"44.5\" cy=\"12\" r=\"1.2\" fill=\"#211a12\"/><circle cx=\"49.5\" cy=\"12\" r=\"1.2\" fill=\"#211a12\"/></svg>", "sabotaje": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"28\" cy=\"24\" r=\"14\" fill=\"#d8d4c8\" stroke=\"#211a12\" stroke-width=\"2.0\"/><polygon points=\"23,17 23,31 35,24\" fill=\"#a8a496\" stroke=\"#211a12\" stroke-width=\"1.4\"/><polygon points=\"43.00,19.00 45.72,26.26 53.46,26.60 47.39,31.43 49.47,38.90 43.00,34.62 36.53,38.90 38.61,31.43 32.54,26.60 40.28,26.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"2.0\" transform=\"rotate(20 43 30)\"/><text x=\"43\" y=\"33\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"5\" font-weight=\"700\" fill=\"#fbf6ea\">1/2</text></svg>", "toxico": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"13.0\" y=\"10.0\" width=\"30\" height=\"20\" rx=\"6.0\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 23.5 30.0 L 21.4 35.0 L 29.5 30.0\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><circle cx=\"28\" cy=\"18\" r=\"6\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.6\"/><circle cx=\"25.5\" cy=\"17\" r=\"1.3\" fill=\"#fbf6ea\"/><circle cx=\"30.5\" cy=\"17\" r=\"1.3\" fill=\"#fbf6ea\"/><path d=\"M 25 21 L 26 23 L 27 21 L 28 23 L 29 21 L 30 23 L 31 21\" fill=\"none\" stroke=\"#fbf6ea\" stroke-width=\"1.2\"/><line x1=\"20\" y1=\"34\" x2=\"18\" y2=\"41\" stroke=\"#e0483b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"26\" y1=\"34\" x2=\"25\" y2=\"43\" stroke=\"#e0483b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"33\" y1=\"34\" x2=\"34\" y2=\"41\" stroke=\"#e0483b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>", "robo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"9\" y=\"10\" width=\"17\" height=\"27\" rx=\"3\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/><rect x=\"37\" y=\"10\" width=\"17\" height=\"27\" rx=\"3\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/><path d=\"M 26 24 Q 32 20 37 24\" fill=\"none\" stroke=\"#e0483b\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"24\" r=\"5\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.6\"/><polygon points=\"43.5,21.3 43.5,26.7 48.3,24\" fill=\"#fbf6ea\"/></svg>", "rumor": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"41.7\" y=\"7.45\" width=\"12.6\" height=\"9.1\" rx=\"2.73\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\"/>\n    <path d=\"M 46.11 16.55 L 45.228 21.55 L 48.63 16.55\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><text x=\"48\" y=\"15\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"5.5\" font-weight=\"700\" fill=\"#e0483b\">?</text><rect x=\"66.6\" y=\"14.1\" width=\"10.8\" height=\"7.800000000000001\" rx=\"2.3400000000000003\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\"/>\n    <path d=\"M 70.38 21.9 L 69.624 26.9 L 72.54 21.9\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><text x=\"72\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"5.5\" font-weight=\"700\" fill=\"#e0483b\">?</text><rect x=\"62.15\" y=\"31.775\" width=\"11.700000000000001\" height=\"8.450000000000001\" rx=\"2.535\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\"/>\n    <path d=\"M 66.245 40.225 L 65.426 45.225 L 68.585 40.225\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><text x=\"68\" y=\"39\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"5.5\" font-weight=\"700\" fill=\"#e0483b\">?</text><rect x=\"17.0\" y=\"14.5\" width=\"22\" height=\"15\" rx=\"4.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 24.7 29.5 L 23.16 34.5 L 29.1 29.5\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><text x=\"28\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"9\" font-weight=\"700\" fill=\"#e0483b\">?</text></svg>", "doxxing": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"18\" y=\"8\" width=\"20\" height=\"27\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"2.0\"/><path d=\"M 18 8 L 38 8 L 30 18 L 18 18 Z\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"1.6\"/><ellipse cx=\"28\" cy=\"13\" rx=\"5\" ry=\"3\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.3\"/><circle cx=\"28\" cy=\"13\" r=\"1.6\" fill=\"#e0483b\"/><circle cx=\"42\" cy=\"30\" r=\"8\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"2.0\"/><line x1=\"47.5\" y1=\"35.5\" x2=\"52\" y2=\"40\" stroke=\"#211a12\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "bots": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"18\" r=\"7\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 23.0 36 Q 23.0 25 31.5 25 Q 40.0 25 40.0 36\" fill=\"#fbe2de\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><rect x=\"8.3\" y=\"19.8\" width=\"8.4\" height=\"8.4\" rx=\"1.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <circle cx=\"10.82\" cy=\"24\" r=\"0.756\" fill=\"#211a12\"/><circle cx=\"14.18\" cy=\"24\" r=\"0.756\" fill=\"#211a12\"/>\n    <line x1=\"12.5\" y1=\"19.8\" x2=\"12.5\" y2=\"17.7\" stroke=\"#211a12\" stroke-width=\"1.5\"/><circle cx=\"12.5\" cy=\"17.28\" r=\"0.63\" fill=\"#211a12\"/><rect x=\"46.3\" y=\"19.8\" width=\"8.4\" height=\"8.4\" rx=\"1.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <circle cx=\"48.82\" cy=\"24\" r=\"0.756\" fill=\"#211a12\"/><circle cx=\"52.18\" cy=\"24\" r=\"0.756\" fill=\"#211a12\"/>\n    <line x1=\"50.5\" y1=\"19.8\" x2=\"50.5\" y2=\"17.7\" stroke=\"#211a12\" stroke-width=\"1.5\"/><circle cx=\"50.5\" cy=\"17.28\" r=\"0.63\" fill=\"#211a12\"/><rect x=\"13.3\" y=\"39.8\" width=\"8.4\" height=\"8.4\" rx=\"1.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <circle cx=\"15.82\" cy=\"44\" r=\"0.756\" fill=\"#211a12\"/><circle cx=\"19.18\" cy=\"44\" r=\"0.756\" fill=\"#211a12\"/>\n    <line x1=\"17.5\" y1=\"39.8\" x2=\"17.5\" y2=\"37.7\" stroke=\"#211a12\" stroke-width=\"1.5\"/><circle cx=\"17.5\" cy=\"37.28\" r=\"0.63\" fill=\"#211a12\"/><rect x=\"41.3\" y=\"39.8\" width=\"8.4\" height=\"8.4\" rx=\"1.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <circle cx=\"43.82\" cy=\"44\" r=\"0.756\" fill=\"#211a12\"/><circle cx=\"47.18\" cy=\"44\" r=\"0.756\" fill=\"#211a12\"/>\n    <line x1=\"45.5\" y1=\"39.8\" x2=\"45.5\" y2=\"37.7\" stroke=\"#211a12\" stroke-width=\"1.5\"/><circle cx=\"45.5\" cy=\"37.28\" r=\"0.63\" fill=\"#211a12\"/><rect x=\"27.3\" y=\"1.7999999999999998\" width=\"8.4\" height=\"8.4\" rx=\"1.26\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <circle cx=\"29.82\" cy=\"6\" r=\"0.756\" fill=\"#211a12\"/><circle cx=\"33.18\" cy=\"6\" r=\"0.756\" fill=\"#211a12\"/>\n    <line x1=\"31.5\" y1=\"1.7999999999999998\" x2=\"31.5\" y2=\"-0.3000000000000007\" stroke=\"#211a12\" stroke-width=\"1.5\"/><circle cx=\"31.5\" cy=\"-0.7200000000000006\" r=\"0.63\" fill=\"#211a12\"/></svg>", "verificacion": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"36\" y=\"22\" width=\"14\" height=\"18\" rx=\"1.5\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\"/><line x1=\"39\" y1=\"27\" x2=\"47\" y2=\"27\" stroke=\"#211a12\" stroke-width=\"1.2\"/><line x1=\"39\" y1=\"31\" x2=\"47\" y2=\"31\" stroke=\"#211a12\" stroke-width=\"1.2\"/><line x1=\"39\" y1=\"35\" x2=\"44\" y2=\"35\" stroke=\"#211a12\" stroke-width=\"1.2\"/><path d=\"M 14.0 7.0 L 34.0 7.0 L 34.0 22.6 Q 34.0 34.3 24 33.0\n    Q 14.0 34.3 14.0 22.6 Z\" fill=\"#e1ebfb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><path d=\"M 18 20 L 22.5 25 L 31 14\" fill=\"none\" stroke=\"#2f6fe4\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"46\" cy=\"18\" r=\"6\" fill=\"none\" stroke=\"#2f6fe4\" stroke-width=\"2.2\"/><line x1=\"50.2\" y1=\"22.2\" x2=\"54\" y2=\"26\" stroke=\"#2f6fe4\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>", "comunicado": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 14 22 L 26 16 L 26 30 L 14 26 Z\" fill=\"#e1ebfb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><rect x=\"10\" y=\"21\" width=\"4\" height=\"6\" rx=\"1\" fill=\"#e1ebfb\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 28 23 Q 33 21 36 23\" fill=\"none\" stroke=\"#2f6fe4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M 28 20 Q 35 18 39 20\" fill=\"none\" stroke=\"#2f6fe4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M 28 17 Q 37 15 42 17\" fill=\"none\" stroke=\"#2f6fe4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"43,7 49,8 47,13 42,12\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.2\" opacity=\"0.75\"/><polygon points=\"49,15 55,16 53,21 48,20\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.2\" opacity=\"0.75\"/><polygon points=\"45,23 51,24 49,29 44,28\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.2\" opacity=\"0.75\"/></svg>", "cuentaverificada": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\">\n    <circle cx=\"31.5\" cy=\"26\" r=\"17\" fill=\"none\" stroke=\"#e1ebfb\" stroke-width=\"2.5\"/>\n    <circle cx=\"31.5\" cy=\"16\" r=\"7.5\" fill=\"#e1ebfb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 17 40 Q 17 26 31.5 26 Q 46 26 46 40\" fill=\"#e1ebfb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/>\n    <circle cx=\"42.5\" cy=\"34.5\" r=\"7.5\" fill=\"#2f6fe4\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 39 34.5 L 41.5 37 L 46.5 31.5\" fill=\"none\" stroke=\"#fbf6ea\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    </svg>", "clickbait": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"10\" width=\"43\" height=\"26\" rx=\"2.5\" fill=\"#fbefd9\" stroke=\"#211a12\" stroke-width=\"2.0\"/><circle cx=\"24\" cy=\"23\" r=\"8\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"21\" cy=\"21\" r=\"1.4\" fill=\"#211a12\"/><circle cx=\"27\" cy=\"21\" r=\"1.4\" fill=\"#211a12\"/><ellipse cx=\"24\" cy=\"27\" rx=\"2.6\" ry=\"3.2\" fill=\"#211a12\"/><path d=\"M 38 30 L 46 20\" fill=\"none\" stroke=\"#e0a12f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"46,20 41,20.5 44.5,24.5\" fill=\"#e0a12f\"/><circle cx=\"47\" cy=\"18\" r=\"3\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.3\"/></svg>", "patrocinado": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"26\" cy=\"22\" r=\"14\" fill=\"#fbefd9\" stroke=\"#211a12\" stroke-width=\"2.0\"/><polygon points=\"22,15 22,29 34,22\" fill=\"#e0a12f\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M 40 12 L 50 12 L 50 20 L 44 26 L 38 20 Z\" fill=\"#e0a12f\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"42.5\" cy=\"15.5\" r=\"1.4\" fill=\"#fbf6ea\"/><text x=\"44\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial\" font-size=\"6\" font-weight=\"700\" fill=\"#fbf6ea\">$</text></svg>", "colabtransp": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M 10 38 L 22 27 Q 25 25 28 27 L 31.5 30\" fill=\"none\" stroke=\"#e0a12f\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 53 38 L 41 27 Q 38 25 35 27 L 31.5 30\" fill=\"none\" stroke=\"#e0a12f\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <rect x=\"27\" y=\"27.5\" width=\"9\" height=\"6\" rx=\"2.5\" fill=\"#fbefd9\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 31.5 12 C 28 8 22 11 22 15.5 C 22 20 31.5 26 31.5 26 C 31.5 26 41 20 41 15.5 C 41 11 35 8 31.5 12 Z\" fill=\"#e0a12f\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/>\n    </svg>", "educativo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"6\" width=\"23\" height=\"30\" rx=\"3\" fill=\"#fbefd9\" stroke=\"#211a12\" stroke-width=\"2.0\"/><path d=\"M 16 40 L 31.5 36 L 47 40 L 47 46 L 31.5 42 L 16 46 Z\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><line x1=\"31.5\" y1=\"36\" x2=\"31.5\" y2=\"42\" stroke=\"#211a12\" stroke-width=\"1.4\"/></svg>", "campana": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"14\" cy=\"14\" r=\"5\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.8\"/>\n    <path d=\"M 8.0 27 Q 8.0 19 14 19 Q 20.0 19 20.0 27\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"49\" cy=\"14\" r=\"5\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.8\"/>\n    <path d=\"M 43.0 27 Q 43.0 19 49 19 Q 55.0 19 55.0 27\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"26\" width=\"16\" height=\"13\" rx=\"1.5\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\"/><line x1=\"27\" y1=\"26\" x2=\"37\" y2=\"26\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 32 20.8 C 26.8 16.8 29.6 12.4 32 16.4\n    C 34.4 12.4 37.2 16.8 32 20.8 Z\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/></svg>", "colaboracion": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"16\" cy=\"20\" r=\"6\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 9.0 35 Q 9.0 26 16 26 Q 23.0 26 23.0 35\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"20\" r=\"6\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 40.0 35 Q 40.0 26 47 26 Q 54.0 26 54.0 35\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"30\" width=\"11\" height=\"8\" rx=\"1.5\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1.6\"/><circle cx=\"31.5\" cy=\"34\" r=\"2.6\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.2\"/><rect x=\"35\" y=\"31.5\" width=\"3\" height=\"3\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/></svg>", "apoyo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"20\" cy=\"16\" r=\"7\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 12.0 33 Q 12.0 23 20 23 Q 28.0 23 28.0 33\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"26\" r=\"4.5\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 39.0 37.5 Q 39.0 30.5 44 30.5 Q 49.0 30.5 49.0 37.5\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M 30 20 L 36 18 Q 39 17 39 20 L 39 24 Q 39 26 36 26 L 32 26\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>", "resena": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"14.00,10.40 15.14,13.44 18.37,13.58 15.84,15.60 16.70,18.72 14.00,16.93 11.30,18.72 12.16,15.60 9.63,13.58 12.86,13.44\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"23.00,10.40 24.14,13.44 27.37,13.58 24.84,15.60 25.70,18.72 23.00,16.93 20.30,18.72 21.16,15.60 18.63,13.58 21.86,13.44\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"32.00,10.40 33.14,13.44 36.37,13.58 33.84,15.60 34.70,18.72 32.00,16.93 29.30,18.72 30.16,15.60 27.63,13.58 30.86,13.44\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"41.00,10.40 42.14,13.44 45.37,13.58 42.84,15.60 43.70,18.72 41.00,16.93 38.30,18.72 39.16,15.60 36.63,13.58 39.86,13.44\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"50.00,10.40 51.14,13.44 54.37,13.58 51.84,15.60 52.70,18.72 50.00,16.93 47.30,18.72 48.16,15.60 45.63,13.58 48.86,13.44\" fill=\"#3fa35a\" stroke=\"#211a12\" stroke-width=\"1\"/>\n    <circle cx=\"31.5\" cy=\"30\" r=\"8\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 16 46 Q 16 32 31.5 32 Q 47 32 47 46\" fill=\"#e2f4e7\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/>\n    </svg>"};
const EVENT_ICON_SVG = {"algoritmo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"8.5\" y=\"33\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(-8 13.5 38)\"/><rect x=\"20.5\" y=\"33\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(4 25.5 38)\"/><rect x=\"32.5\" y=\"33\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(-6 37.5 38)\"/><rect x=\"44.5\" y=\"33\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(8 49.5 38)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(0 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(45 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(90 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(135 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(180 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(225 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(270 31.5 20)\"/><rect x=\"29.9\" y=\"6\" width=\"3.2\" height=\"4\" fill=\"#7c5fe0\" transform=\"rotate(315 31.5 20)\"/><circle cx=\"31.5\" cy=\"20\" r=\"9\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\"/><circle cx=\"31.5\" cy=\"20\" r=\"3.5\" fill=\"#fbf6ea\"/></svg>", "viral": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"22\" r=\"9\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.6\" opacity=\"0.6538461538461539\"/><circle cx=\"31.5\" cy=\"22\" r=\"15\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.6\" opacity=\"0.42307692307692313\"/><circle cx=\"31.5\" cy=\"22\" r=\"21\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.6\" opacity=\"0.1923076923076923\"/><circle cx=\"31.5\" cy=\"22\" r=\"6\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.8\"/><polygon points=\"29.5,19 29.5,25 34.5,22\" fill=\"#fbf6ea\"/></svg>", "auditoria": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"16\" y=\"8\" width=\"31\" height=\"26\" rx=\"2\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/><rect x=\"26\" y=\"5\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.4\"/><rect x=\"20\" y=\"22\" width=\"8\" height=\"10\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><rect x=\"30\" y=\"22\" width=\"8\" height=\"10\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><rect x=\"40\" y=\"22\" width=\"8\" height=\"10\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><circle cx=\"44\" cy=\"34\" r=\"7\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"2.4\"/><line x1=\"49\" y1=\"39\" x2=\"53\" y2=\"43\" stroke=\"#7c5fe0\" stroke-width=\"2.8\" stroke-linecap=\"round\"/></svg>", "caida": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"4\" width=\"23\" height=\"32\" rx=\"3\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/><rect x=\"24\" y=\"30\" width=\"3\" height=\"4\" fill=\"#7c5fe0\"/><rect x=\"29\" y=\"27\" width=\"3\" height=\"7\" fill=\"#c9c4b8\"/><rect x=\"34\" y=\"24\" width=\"3\" height=\"10\" fill=\"#7c5fe0\"/><ellipse cx=\"31.5\" cy=\"18\" rx=\"9\" ry=\"6\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\"/><ellipse cx=\"26\" cy=\"20\" rx=\"5\" ry=\"4\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\"/><ellipse cx=\"37\" cy=\"20\" rx=\"5\" ry=\"4\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\"/><line x1=\"22\" y1=\"10\" x2=\"42\" y2=\"28\" stroke=\"#7c5fe0\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>", "diasinalgoritmo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"42.50\" y1=\"20.00\" x2=\"47.00\" y2=\"20.00\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"39.28\" y1=\"27.78\" x2=\"42.46\" y2=\"30.96\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"31.50\" y1=\"31.00\" x2=\"31.50\" y2=\"35.50\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"23.72\" y1=\"27.78\" x2=\"20.54\" y2=\"30.96\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"20.50\" y1=\"20.00\" x2=\"16.00\" y2=\"20.00\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"23.72\" y1=\"12.22\" x2=\"20.54\" y2=\"9.04\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"31.50\" y1=\"9.00\" x2=\"31.50\" y2=\"4.50\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"39.28\" y1=\"12.22\" x2=\"42.46\" y2=\"9.04\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n    <circle cx=\"31.5\" cy=\"20\" r=\"9\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <rect x=\"20\" y=\"34\" width=\"23\" height=\"15\" rx=\"2.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    </svg>", "escandalo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"5.5\" y=\"10\" width=\"12\" height=\"6\" rx=\"1\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.3\" transform=\"rotate(-10 11.5 13)\"/><rect x=\"45.5\" y=\"8\" width=\"12\" height=\"6\" rx=\"1\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.3\" transform=\"rotate(8 51.5 11)\"/><rect x=\"9.5\" y=\"32\" width=\"12\" height=\"6\" rx=\"1\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.3\" transform=\"rotate(-6 15.5 35)\"/><rect x=\"43.5\" y=\"34\" width=\"12\" height=\"6\" rx=\"1\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.3\" transform=\"rotate(10 49.5 37)\"/><polygon points=\"20,6 43,6 34,30 29,30\" fill=\"#ece6fb\" opacity=\"0.7\"/><circle cx=\"31.5\" cy=\"30\" r=\"6.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 24.0 45.5 Q 24.0 36.5 31.5 36.5 Q 39.0 36.5 39.0 45.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/></svg>", "tendencia": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 12 40 L 24 26 L 34 34 L 50 12\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"50,12 43,13 48,19\" fill=\"#7c5fe0\"/><path d=\"M 24 24.1 C 20.1 21.1 22.2 17.8 24 20.8\n    C 25.8 17.8 27.9 21.1 24 24.1 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><polygon points=\"36.00,26.50 36.86,28.81 39.33,28.92 37.40,30.45 38.06,32.83 36.00,31.47 33.94,32.83 34.60,30.45 32.67,28.92 35.14,28.81\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1\"/><path d=\"M 46 18.82 C 42.62 16.22 44.44 13.36 46 15.96\n    C 47.56 13.36 49.38 16.22 46 18.82 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/></svg>", "terminos": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"24\" y=\"8\" width=\"15\" height=\"19\" rx=\"1.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/><line x1=\"27\" y1=\"13\" x2=\"36\" y2=\"13\" stroke=\"#211a12\" stroke-width=\"1.2\"/><line x1=\"27\" y1=\"17\" x2=\"36\" y2=\"17\" stroke=\"#211a12\" stroke-width=\"1.2\"/><line x1=\"27\" y1=\"21\" x2=\"33\" y2=\"21\" stroke=\"#211a12\" stroke-width=\"1.2\"/><path d=\"M 22 32 L 12 40\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"12,40 16,39.5 14.5,36\" fill=\"#7c5fe0\"/><path d=\"M 41 32 L 51 40\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"51,40 47,39.5 48.5,36\" fill=\"#7c5fe0\"/><circle cx=\"10\" cy=\"42\" r=\"3.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.5\"/>\n    <path d=\"M 5.5 51.5 Q 5.5 45.5 10 45.5 Q 14.5 45.5 14.5 51.5\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M 53 44.45 C 48.45 40.95 50.9 37.1 53 40.6\n    C 55.1 37.1 57.55 40.95 53 44.45 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/></svg>", "transparencia": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"22\" r=\"17\" fill=\"#ece6fb\" opacity=\"0.5\" stroke=\"#7c5fe0\" stroke-width=\"1.6\"/><path d=\"M 18 22 Q 31.5 10 45 22 Q 31.5 34 18 22 Z\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"2.0\"/><circle cx=\"31.5\" cy=\"22\" r=\"6\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.8\"/></svg>", "bloqueo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"21\" r=\"15\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/><ellipse cx=\"31.5\" cy=\"21\" rx=\"6\" ry=\"15\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.2\"/><line x1=\"16.5\" y1=\"21\" x2=\"46.5\" y2=\"21\" stroke=\"#211a12\" stroke-width=\"1.2\"/><path d=\"M 18 13 Q 31.5 20 45 13\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1\"/><path d=\"M 18 29 Q 31.5 22 45 29\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1\"/><circle cx=\"42\" cy=\"30\" r=\"8\" fill=\"#fbf6ea\" stroke=\"#7c5fe0\" stroke-width=\"2.6\"/><line x1=\"37\" y1=\"35\" x2=\"47\" y2=\"25\" stroke=\"#7c5fe0\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>", "colapso": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"8\" width=\"23\" height=\"8\" rx=\"1\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"24\" cy=\"12\" r=\"1.3\" fill=\"#7c5fe0\"/><rect x=\"20\" y=\"18\" width=\"23\" height=\"8\" rx=\"1\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"24\" cy=\"22\" r=\"1.3\" fill=\"#7c5fe0\"/><rect x=\"20\" y=\"28\" width=\"23\" height=\"8\" rx=\"1\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"24\" cy=\"32\" r=\"1.3\" fill=\"#7c5fe0\"/><line x1=\"47\" y1=\"12\" x2=\"51\" y2=\"8\" stroke=\"#7c5fe0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"22\" x2=\"53\" y2=\"18\" stroke=\"#7c5fe0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"46\" y1=\"32\" x2=\"50\" y2=\"28\" stroke=\"#7c5fe0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>", "solidario": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"6.0\" r=\"4\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 27.0 16.0 Q 27.0 10.0 31.5 10.0 Q 36.0 10.0 36.0 16.0\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"46.71690426072246\" cy=\"17.05572809000084\" r=\"4\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 42.21690426072246 27.05572809000084 Q 42.21690426072246 21.05572809000084 46.71690426072246 21.05572809000084 Q 51.21690426072246 21.05572809000084 51.21690426072246 27.05572809000084\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"40.904564036679574\" cy=\"34.94427190999916\" r=\"4\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 36.404564036679574 44.94427190999916 Q 36.404564036679574 38.94427190999916 40.904564036679574 38.94427190999916 Q 45.404564036679574 38.94427190999916 45.404564036679574 44.94427190999916\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"22.095435963320433\" cy=\"34.94427190999916\" r=\"4\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 17.595435963320433 44.94427190999916 Q 17.595435963320433 38.94427190999916 22.095435963320433 38.94427190999916 Q 26.595435963320433 38.94427190999916 26.595435963320433 44.94427190999916\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"16.28309573927754\" cy=\"17.055728090000844\" r=\"4\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 11.783095739277542 27.055728090000844 Q 11.783095739277542 21.055728090000844 16.28309573927754 21.055728090000844 Q 20.78309573927754 21.055728090000844 20.78309573927754 27.055728090000844\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M 31.5 25.5 C 25.0 20.5 28.5 15.0 31.5 20.0\n    C 34.5 15.0 38.0 20.5 31.5 25.5 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/></svg>", "filtracionmasiva": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><ellipse cx=\"31.5\" cy=\"16\" rx=\"14\" ry=\"8\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/><line x1=\"20\" y1=\"10\" x2=\"43\" y2=\"22\" stroke=\"#7c5fe0\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"11\" y=\"28\" width=\"10\" height=\"13\" rx=\"1.2\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(8 16 34.5)\"/><rect x=\"24\" y=\"28\" width=\"10\" height=\"13\" rx=\"1.2\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(-8 29 34.5)\"/><rect x=\"37\" y=\"28\" width=\"10\" height=\"13\" rx=\"1.2\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.6\" transform=\"rotate(8 42 34.5)\"/></svg>", "nuevoinfluencer": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"38\" y=\"24\" width=\"10\" height=\"14\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><rect x=\"42\" y=\"26\" width=\"10\" height=\"14\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><rect x=\"46\" y=\"28\" width=\"10\" height=\"14\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.6\"/><circle cx=\"22\" cy=\"18\" r=\"7\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 14.0 35 Q 14.0 25 22 25 Q 30.0 25 30.0 35\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><polygon points=\"11.00,7.00 11.74,8.98 13.85,9.07 12.20,10.39 12.76,12.43 11.00,11.26 9.24,12.43 9.80,10.39 8.15,9.07 10.26,8.98\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"36.00,5.80 36.54,7.25 38.09,7.32 36.88,8.29 37.29,9.78 36.00,8.92 34.71,9.78 35.12,8.29 33.91,7.32 35.46,7.25\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1\"/><polygon points=\"13.00,25.60 13.59,27.18 15.28,27.26 13.96,28.31 14.41,29.94 13.00,29.01 11.59,29.94 12.04,28.31 10.72,27.26 12.41,27.18\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1\"/></svg>", "leyproteccion": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 15.0 7.0 L 41.0 7.0 L 41.0 25.0 Q 41.0 38.5 28 37.0\n    Q 15.0 38.5 15.0 25.0 Z\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><rect x=\"24\" y=\"14\" width=\"15\" height=\"18\" rx=\"1.5\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.8\"/><line x1=\"27\" y1=\"19\" x2=\"36\" y2=\"19\" stroke=\"#211a12\" stroke-width=\"1.1\"/><line x1=\"27\" y1=\"23\" x2=\"36\" y2=\"23\" stroke=\"#211a12\" stroke-width=\"1.1\"/><rect x=\"42\" y=\"26\" width=\"10\" height=\"8\" rx=\"1.5\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 44 26 L 44 22 Q 44 18 47 18 Q 50 18 50 22 L 50 26\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.8\"/></svg>", "retoviral": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 24 12 L 39 12 L 38 24 Q 38 30 31.5 30 Q 25 30 25 24 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><rect x=\"27.5\" y=\"30\" width=\"8\" height=\"5\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.6\"/><rect x=\"24\" y=\"35\" width=\"15\" height=\"3.5\" rx=\"1\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 24 14 Q 16 14 17 21 Q 18 26 25 24\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 39 14 Q 47 14 46 21 Q 45 26 38 24\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 13 32.1 C 9.1 29.1 11.2 25.8 13 28.8\n    C 14.8 25.8 16.9 29.1 13 32.1 Z\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"30\" r=\"4\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.8\"/></svg>", "hackeo": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><g opacity=\"0.5\" transform=\"translate(2,-1.5)\"><circle cx=\"31.5\" cy=\"18\" r=\"7\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.6\"/>\n    <path d=\"M 23.5 35 Q 23.5 25 31.5 25 Q 39.5 25 39.5 35\" fill=\"#e0483b\" stroke=\"#211a12\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></g><circle cx=\"31.5\" cy=\"18\" r=\"7\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 23.5 35 Q 23.5 25 31.5 25 Q 39.5 25 39.5 35\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><rect x=\"42\" y=\"30\" width=\"9\" height=\"7\" rx=\"1.3\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.6\"/><path d=\"M 44 30 L 44 26 Q 44 24 46.5 24\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>", "boicot": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M 14 20 L 30 20 L 28 38 L 16 38 Z\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><path d=\"M 18 20 Q 18 13 22 13 Q 26 13 26 20\" fill=\"none\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"22\" cy=\"28\" r=\"6\" fill=\"#fbf6ea\" stroke=\"#7c5fe0\" stroke-width=\"2.2\"/><line x1=\"18.5\" y1=\"31.5\" x2=\"25.5\" y2=\"24.5\" stroke=\"#7c5fe0\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"24\" r=\"6\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 39.0 39 Q 39.0 30 46 30 Q 53.0 30 53.0 39\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/></svg>", "reconocimiento": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"31.5\" cy=\"14\" r=\"10\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.4\" opacity=\"0.5\"/><circle cx=\"31.5\" cy=\"30\" r=\"7\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\"/>\n    <path d=\"M 23.5 47 Q 23.5 37 31.5 37 Q 39.5 37 39.5 47\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><circle cx=\"31.5\" cy=\"14\" r=\"7.5\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"2.0\"/><polygon points=\"31.5,9 33,13 31.5,17 30,13\" fill=\"#fbf6ea\"/><path d=\"M 26 20 L 22 28 L 27 26 L 29 31 L 32 21\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M 37 20 L 41 28 L 36 26 L 34 31 L 31 21\" fill=\"#7c5fe0\" stroke=\"#211a12\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/></svg>", "anonimato": "<svg viewBox=\"0 0 63 46\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"14\" y=\"15\" width=\"13\" height=\"18\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.8\"/><rect x=\"31\" y=\"15\" width=\"13\" height=\"18\" rx=\"2\" fill=\"#fbf6ea\" stroke=\"#211a12\" stroke-width=\"1.8\"/><circle cx=\"37.5\" cy=\"24\" r=\"3\" fill=\"#ece6fb\" stroke=\"#211a12\" stroke-width=\"1.3\"/><rect x=\"48\" y=\"15\" width=\"13\" height=\"18\" rx=\"2\" fill=\"#2f1a5c\" stroke=\"#211a12\" stroke-width=\"1.8\"/><path d=\"M 22 40 Q 31.5 46 41 40\" fill=\"none\" stroke=\"#7c5fe0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"41,40 36.5,38.5 37.5,42.5\" fill=\"#7c5fe0\"/></svg>"};

const CARD_DEFS = {
  filtracion:   {cat:'ataque', name:'Filtración de Datos', icon:'🔓', desc:'Expones información privada de otra persona sin su consentimiento.', primary:{seguidores:-4}, secondary:{seguidores:2, etica:-2}, dice:'normal', counterKey:'verificacion'},
  funa:         {cat:'ataque', name:'Funa', icon:'📢', desc:'Organizas o te sumas a una campaña pública para "cancelar" a un jugador.', primary:{seguidores:-4}, secondary:null, dice:'normal', counterKey:'comunicado'},
  suplantacion: {cat:'ataque', name:'Suplantación de Identidad', icon:'🎭', desc:'Creas un perfil haciéndote pasar por otro jugador.', primary:{seguidores:-4}, secondary:{etica:-2}, dice:'normal', counterKey:'cuentaverificada'},
  sabotaje:     {cat:'ataque', name:'Sabotaje de Contenido', icon:'🚧', desc:'Reportas en masa el perfil de un jugador para que deje de ser visible: su próxima carta jugada tendrá la mitad de efecto.', special:'sabotaje', dice:'special'},
  toxico:       {cat:'ataque', name:'Comentario Tóxico', icon:'🗯️', desc:'Dejas comentarios de odio o acoso en el contenido de otro jugador.', primary:{seguidores:-2}, secondary:{etica:-2}, dice:'normal'},
  robo:         {cat:'ataque', name:'Robo de Contenido', icon:'📋', desc:'Tomas el contenido de otro jugador y lo publicas como propio.', primary:{seguidores:-4}, secondary:{seguidores:4}, dice:'normal'},
  rumor:        {cat:'ataque', name:'Rumor Infundado', icon:'💬', desc:'Compartes información sin confirmar, dañando la imagen del jugador.', primary:{seguidores:-2, etica:-2}, secondary:null, dice:'normal'},
  doxxing:      {cat:'ataque', name:'Doxxing Parcial', icon:'🗂️', desc:'Revelas una carta boca abajo de algún jugador, a tu elección.', special:'doxxing', dice:'special'},
  bots:         {cat:'ataque', name:'Bots de Acoso', icon:'🤖', desc:'Usas cuentas falsas para acosar en masa; el daño escala según cuántas cartas boca abajo tiene el objetivo.', special:'bots', dice:'normal'},
  verificacion: {cat:'defensa', name:'Verificación de Fuentes', icon:'✅', desc:'Anula Filtración de Datos y devuelve el efecto al atacante.', counters:'filtracion'},
  comunicado:   {cat:'defensa', name:'Comunicado Oficial', icon:'📣', desc:'Anula Funa.', counters:'funa'},
  cuentaverificada: {cat:'defensa', name:'Cuenta Verificada', icon:'🔵', desc:'Anula Suplantación de Identidad.', counters:'suplantacion'},
  clickbait:    {cat:'beneficio', name:'Clickbait', icon:'🖱️', desc:'Usas títulos o miniaturas engañosas para generar clics.', primary:{seguidores:6}, secondary:{etica:-2}, dice:'normal'},
  patrocinado:  {cat:'beneficio', name:'Contenido Patrocinado', icon:'💰', desc:'Patrocinas una marca famosa en medio de tus videos.', primary:{seguidores:2}, secondary:null, dice:'normal'},
  colabtransp:  {cat:'beneficio', name:'Colaboración Transparente', icon:'🤝', desc:'Trabajas con una organización benéfica de forma transparente.', primary:{seguidores:2}, secondary:{etica:4}, dice:'normal'},
  educativo:    {cat:'beneficio', name:'Contenido Educativo', icon:'📚', desc:'Publicas contenido educativo, poco atractivo pero bien visto.', primary:{etica:2}, secondary:null, dice:'normal'},
  campana:      {cat:'comunidad', name:'Campaña Benéfica', icon:'🎗️', desc:'Organizas una causa benéfica e invitas a otro jugador. Ambos ganan.', both:{etica:2}},
  colaboracion: {cat:'comunidad', name:'Colaboración', icon:'🎬', desc:'Haces un video junto a otro jugador. Ambos ganan.', both:{seguidores:2}},
  apoyo:        {cat:'comunidad', name:'Apoyo a Colega', icon:'🙌', desc:'Ayudas voluntariamente a otro jugador para que tenga más visibilidad.', other:{seguidores:2}},
  resena:       {cat:'comunidad', name:'Reseña Destacada', icon:'⭐', desc:'Dejas una reseña pública muy positiva sobre otro jugador.', other:{seguidores:4}},
};
const CAT_META = { ataque:{label:'Ataque', color:'#ff2e7e'}, defensa:{label:'Defensa', color:'#2bd9f0'}, beneficio:{label:'Beneficio', color:'#f4c24b'}, comunidad:{label:'Comunidad', color:'#49e08b'} };

const EVENTS = [
  { key:'algoritmo', icon:'🧮', title:'Nuevo Algoritmo', text:'Todos pierden 2 Seguidores, excepto quien tenga más Ética (empate: se resuelve al azar entre los empatados).' },
  { key:'viral', icon:'📈', title:'Viral Inesperado', text:'Quien tenga menos Seguidores gana 4 Seguidores (empate: todos los empatados ganan).' },
  { key:'auditoria', icon:'🔍', title:'Auditoría de Datos', text:'Quien tenga cartas boca abajo revela una (sin activar su efecto).' },
  { key:'caida', icon:'📴', title:'Caída de la Plataforma', text:'Nadie puede jugar cartas de Ataque esta ronda.' },
  { key:'diasinalgoritmo', icon:'🌤️', title:'Día sin Algoritmo', text:'Todos ganan 2 Ética.' },
  { key:'escandalo', icon:'🚨', title:'Escándalo Mediático', text:'Quien tenga más Seguidores pierde 4 Ética (empate: todos los empatados pierden).' },
  { key:'tendencia', icon:'🎟️', title:'Tendencia Positiva', text:'Todos ganan 2 fichas blancas y deciden de inmediato cómo repartirlas.' },
  { key:'terminos', icon:'📜', title:'Cambio de Términos y Condiciones', text:'Todos deben elegir: perder 2 Seguidores o perder 2 Ética.' },
  { key:'transparencia', icon:'🔎', title:'Semana de la Transparencia', text:'Las cartas de Comunidad dan el doble de efecto esta ronda.' },
  { key:'bloqueo', icon:'🌎', title:'Bloqueo Regional', text:'Quien tenga menos Ética pierde 2 Seguidores (empate: todos los empatados pierden).' },
  { key:'colapso', icon:'💥', title:'Colapso de Servidores', text:'Todos pierden 2 Seguidores.' },
  { key:'solidario', icon:'🤲', title:'Movimiento Solidario', text:'Todos los que tengan menos de 6 Ética ganan 2 fichas blancas.' },
  { key:'filtracionmasiva', icon:'💧', title:'Filtración Masiva', text:'Todos pierden 2 Ética.' },
  { key:'nuevoinfluencer', icon:'✨', title:'Nuevo Influencer entra al Feed', text:'Quien tenga menos Seguidores roba 1 carta extra (empate: todos los empatados roban).' },
  { key:'leyproteccion', icon:'🔒', title:'Ley de Protección de Datos', text:'La carta "Filtración de Datos" queda bloqueada esta ronda.' },
  { key:'retoviral', icon:'🏆', title:'Reto Viral Positivo', text:'Quien juegue una carta de Comunidad esta ronda gana 2 fichas blancas extra.' },
  { key:'hackeo', icon:'💻', title:'Cuenta Hackeada al Azar', text:'Un jugador elegido al azar pierde 2 Seguidores y 2 Ética.' },
  { key:'boicot', icon:'🚫', title:'Boicot de Marcas', text:'Quien tenga menos de 4 Ética pierde 2 Seguidores.' },
  { key:'reconocimiento', icon:'🏅', title:'Reconocimiento Público', text:'Quien tenga más Ética gana 4 fichas blancas (empate: todos los empatados ganan).' },
  { key:'anonimato', icon:'🎥', title:'Fin del Anonimato', text:'Todos muestran boca arriba una carta de su mano al resto.' },
];

const MODES = {
  corta: { label:'Corta', rounds:5, blue:3, black:3, white:0, goal:20 },
  media: { label:'Media', rounds:9, blue:5, black:5, white:0, goal:30 },
  larga: { label:'Larga', rounds:13, blue:5, black:5, white:2, goal:45 },
};

const SEAT_COLORS = ['#2bd9f0','#ff2e7e','#f4c24b','#49e08b'];
const HUMAN_INDEX = 0;
const DIE_FACES = ['⚀','⚁','⚂','⚃','⚄','⚅'];

/* ============================ ESTADO ============================ */
let state = null;
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function fmtSigned(n){ return (n>0?'+':'') + n; }
function rollDie(){ return 1 + Math.floor(Math.random()*6); }
function pushLog(msg){ state.roundLog.push(msg); }

function buildActionDeck(){
  const deck = [];
  Object.keys(CARD_DEFS).forEach(key=>{
    for(let i=0;i<4;i++){ deck.push({ key, uid: Math.random().toString(36).slice(2) }); }
  });
  return shuffle(deck);
}
function drawCard(){
  if(state.deck.length===0){
    if(state.discard.length===0) return null;
    state.deck = shuffle(state.discard);
    state.discard = [];
  }
  return state.deck.pop();
}
function refillHand(p){
  while(p.hand.length < 5){
    const c = drawCard();
    if(!c) break;
    p.hand.push(c);
  }
}

/* ============================ SETUP ============================ */
function startMatch(humanName, modeKey){
  const mode = MODES[modeKey];
  const names = [humanName||'Tú', 'Ana (IA)', 'Beto (IA)', 'Cami (IA)'];
  state = {
    screen:'table', modeKey, mode,
    players: names.map((n,i)=>({
      id:i, name:n, isAI:i!==HUMAN_INDEX, color:SEAT_COLORS[i],
      seguidores: mode.blue, etica: mode.black, hand:[], faceDown:[],
      flags:{ halfNextCard:false }, bustedOut:false, won:false, lastPlayed:null,
    })),
    deck: buildActionDeck(), discard:[],
    round:0, phase:'PRE', roundLog:[], roundFlags:{}, toast:null,
    turnActionsUsed:0, previewCard:null, targetPick:null, faceDownActivate:null,
    diceResult:null, defensePrompt:null, wildcardPick:null,
    aiTurnQueue:[], winnerInfo:null,
  };
  state.players.forEach(p=>{ for(let i=0;i<6;i++){ const c=drawCard(); if(c) p.hand.push(c); } });
  // fichas blancas iniciales (modo Larga): repartidas automáticamente mitad/mitad para no interrumpir el inicio
  state.players.forEach(p=>{
    if(mode.white){
      const toSeg = Math.ceil(mode.white/2), toEt = mode.white - toSeg;
      p.seguidores += toSeg; p.etica += toEt;
    }
    p.ethicsTier = getEthicsTier(p.etica);
  });
  startRound();
}

function activePlayers(){ return state.players.filter(p=>!p.bustedOut && !p.won); }

function startRound(){
  if(state.round >= state.mode.rounds){ return endMatch('rounds'); }
  state.round++;
  state.roundLog = [];
  state.roundFlags = {};
  state.turnActionsUsed = 0;
  state.players.forEach(p=>{ p.lastPlayed = null; });
  if(state.round===1 || (state.round-1)%2===0){
    state.activeEvent = EVENTS[Math.floor(Math.random()*EVENTS.length)];
    applyEvent(state.activeEvent);
  } else {
    state.activeEvent = null;
  }
  if(checkWinLoss()) return;
  state.phase = state.activeEvent ? 'EVENT_REVEAL' : 'HUMAN_TURN';
  render();
}
function continueAfterEvent(){ state.phase='HUMAN_TURN'; render(); }

/* ============================ EVENTOS ============================ */
function wildcardGrant(player, n, cb){
  if(!n){ if(cb) cb(); return; }
  if(player.isAI){
    const toSeg = Math.round(Math.random()*n);
    player.seguidores += toSeg; player.etica += (n-toSeg);
    pushLog(player.name+': repartió '+n+' fichas blancas ('+toSeg+' seguidores, '+(n-toSeg)+' ética)');
    if(cb) cb();
    return;
  }
  state.wildcardPick = { n, seg: Math.ceil(n/2), player, cb };
}
function adjustWildcardPick(delta){
  const w = state.wildcardPick;
  const next = w.seg + delta;
  if(next<0 || next>w.n) return;
  w.seg = next;
  render();
}
function confirmWildcardPick(){
  const w = state.wildcardPick;
  w.player.seguidores += w.seg;
  w.player.etica += (w.n - w.seg);
  pushLog(w.player.name+': repartió '+w.n+' fichas blancas ('+w.seg+' seguidores, '+(w.n-w.seg)+' ética)');
  state.wildcardPick = null;
  if(w.cb) w.cb();
  render();
}

function applyEvent(ev){
  const all = activePlayers();
  if(ev.key==='algoritmo'){
    const maxE = Math.max(...all.map(p=>p.etica));
    const tied = all.filter(p=>p.etica===maxE);
    const safe = tied.length>1 ? tied[Math.floor(Math.random()*tied.length)] : tied[0];
    all.forEach(p=>{ if(p!==safe){ p.seguidores=Math.max(0,p.seguidores-2); pushLog(p.name+': -2 seguidores (Nuevo Algoritmo)'); } });
    if(tied.length>1) pushLog(safe.name+' se salvó al azar por el empate de ética.');
  } else if(ev.key==='viral'){
    const minS = Math.min(...all.map(p=>p.seguidores));
    all.forEach(p=>{ if(p.seguidores===minS){ p.seguidores+=4; pushLog(p.name+': +4 seguidores (Viral Inesperado)'); } });
  } else if(ev.key==='auditoria'){
    all.forEach(p=>{ if(p.faceDown.length){ const c=p.faceDown[0]; pushLog('Se reveló que '+p.name+' tiene boca abajo: '+CARD_DEFS[c.key].name); } });
  } else if(ev.key==='caida'){
    state.roundFlags.noAttacks = true;
  } else if(ev.key==='diasinalgoritmo'){
    all.forEach(p=>{ p.etica+=2; }); pushLog('Todos ganan +2 ética (Día sin Algoritmo).');
  } else if(ev.key==='escandalo'){
    const maxS = Math.max(...all.map(p=>p.seguidores));
    all.forEach(p=>{ if(p.seguidores===maxS){ p.etica=Math.max(0,p.etica-4); pushLog(p.name+': -4 ética (Escándalo Mediático)'); } });
  } else if(ev.key==='tendencia'){
    all.forEach(p=> wildcardGrant(p, 2));
  } else if(ev.key==='terminos'){
    all.forEach(p=>{
      if(p.isAI){
        if(p.seguidores>p.etica){ p.seguidores=Math.max(0,p.seguidores-2); pushLog(p.name+' eligió perder 2 seguidores (Cambio de Términos)'); }
        else { p.etica=Math.max(0,p.etica-2); pushLog(p.name+' eligió perder 2 ética (Cambio de Términos)'); }
      }
    });
    const human = state.players[HUMAN_INDEX];
    if(!human.bustedOut && !human.won) state.termsChoicePending = true;
  } else if(ev.key==='transparencia'){
    state.roundFlags.comunidadDouble = true;
  } else if(ev.key==='bloqueo'){
    const minE = Math.min(...all.map(p=>p.etica));
    all.forEach(p=>{ if(p.etica===minE){ p.seguidores=Math.max(0,p.seguidores-2); pushLog(p.name+': -2 seguidores (Bloqueo Regional)'); } });
  } else if(ev.key==='colapso'){
    all.forEach(p=>{ p.seguidores=Math.max(0,p.seguidores-2); }); pushLog('Todos pierden 2 seguidores (Colapso de Servidores).');
  } else if(ev.key==='solidario'){
    all.forEach(p=>{ if(p.etica<6) wildcardGrant(p, 2); });
  } else if(ev.key==='filtracionmasiva'){
    all.forEach(p=>{ p.etica=Math.max(0,p.etica-2); }); pushLog('Todos pierden 2 ética (Filtración Masiva).');
  } else if(ev.key==='nuevoinfluencer'){
    const minS = Math.min(...all.map(p=>p.seguidores));
    all.forEach(p=>{ if(p.seguidores===minS){ const c=drawCard(); if(c){ p.hand.push(c); pushLog(p.name+' robó una carta extra (Nuevo Influencer).'); } } });
  } else if(ev.key==='leyproteccion'){
    state.roundFlags.blockedCard = 'filtracion';
  } else if(ev.key==='retoviral'){
    state.roundFlags.comunidadBonus = true;
  } else if(ev.key==='hackeo'){
    const victim = all[Math.floor(Math.random()*all.length)];
    victim.seguidores=Math.max(0,victim.seguidores-2); victim.etica=Math.max(0,victim.etica-2);
    pushLog(victim.name+': -2 seguidores y -2 ética (Cuenta Hackeada al Azar)');
  } else if(ev.key==='boicot'){
    all.forEach(p=>{ if(p.etica<4){ p.seguidores=Math.max(0,p.seguidores-2); pushLog(p.name+': -2 seguidores (Boicot de Marcas)'); } });
  } else if(ev.key==='reconocimiento'){
    const maxE = Math.max(...all.map(p=>p.etica));
    all.forEach(p=>{ if(p.etica===maxE) wildcardGrant(p, 4); });
  } else if(ev.key==='anonimato'){
    all.forEach(p=>{ if(p.hand.length){ const c=p.hand[0]; pushLog(p.name+' muestra: '+CARD_DEFS[c.key].name); } });
  }
}
function resolveTermsChoice(loseWhat){
  const human = state.players[HUMAN_INDEX];
  if(loseWhat==='seguidores'){ human.seguidores=Math.max(0,human.seguidores-2); pushLog(human.name+' eligió perder 2 seguidores (Cambio de Términos)'); }
  else { human.etica=Math.max(0,human.etica-2); pushLog(human.name+' eligió perder 2 ética (Cambio de Términos)'); }
  state.termsChoicePending = false;
  checkWinLoss();
  render();
}

/* ============================ EFECTOS DE CARTAS ============================ */
function applyDelta(player, effect, mult, log, name){
  if(!effect) return 0;
  let totalApplied = 0;
  if(effect.seguidores){ const d=Math.round(effect.seguidores*mult); const before=player.seguidores; player.seguidores=Math.max(0,player.seguidores+d); const applied=player.seguidores-before; log.push(name+': '+fmtSigned(applied)+' seguidores'); totalApplied+=Math.abs(applied) * (applied<0?-1:1); }
  if(effect.etica){ const d=Math.round(effect.etica*mult); const before=player.etica; player.etica=Math.max(0,player.etica+d); const applied=player.etica-before; log.push(name+': '+fmtSigned(applied)+' ética'); if(applied<0) return -1; }
  return 0;
}

function resolveAttackEffect(cardKey, actor, target, log){
  const card = CARD_DEFS[cardKey];
  const roll = rollDie();
  const outcome = card.dice==='special' ? (roll<=3?'rebound':'full') : (roll<=2?'rebound':(roll<=4?'half':'full'));
  let halfPenalty = 1;
  if(actor.flags.halfNextCard){ halfPenalty = 0.5; actor.flags.halfNextCard=false; log.push('(Sabotaje previo: efecto de '+actor.name+' reducido a la mitad)'); }
  if(card.special==='sabotaje'){
    const victim = outcome==='rebound' ? actor : target;
    victim.flags.halfNextCard = true;
    log.push((outcome==='rebound'?'¡Rebote! '+actor.name:target.name)+' sufrirá la mitad de efecto en su próxima carta.');
  } else if(card.special==='doxxing'){
    const victim = outcome==='rebound' ? actor : target;
    if(victim.faceDown.length){ const idx=Math.floor(Math.random()*victim.faceDown.length); log.push('Se reveló que '+victim.name+' tenía boca abajo: '+CARD_DEFS[victim.faceDown[idx].key].name); }
    else { log.push('No había cartas boca abajo que revelar.'); }
  } else if(card.special==='bots'){
    const magnitude = target.faceDown.length*2;
    if(magnitude===0){ log.push('El objetivo no tiene cartas boca abajo: sin efecto.'); }
    else if(outcome==='rebound'){ applyDelta(actor, {seguidores:-magnitude}, halfPenalty, log, actor.name); }
    else { const mult=(outcome==='half'?0.5:1)*halfPenalty; applyDelta(target, {seguidores:-magnitude}, mult, log, target.name); }
  } else {
    if(outcome==='rebound'){ applyDelta(actor, card.primary, halfPenalty, log, actor.name); }
    else { const mult=(outcome==='half'?0.5:1)*halfPenalty; applyDelta(target, card.primary, mult, log, target.name); }
    applyDelta(actor, card.secondary, 1, log, actor.name);
  }
  return { roll, outcome };
}
function getEthicsTier(etica){
  if(etica <= 2) return 'baja';
  if(etica >= 10) return 'alta';
  return 'media';
}
const ETHICS_EMOJI = { baja:'😠', media:'😐', alta:'😇' };
function checkEthicsTierChange(p){
  const tier = getEthicsTier(p.etica);
  if(p.ethicsTier === tier) return;
  const prev = p.ethicsTier;
  p.ethicsTier = tier;
  if(tier==='baja'){ pushLog('😠 '+p.name+': tus seguidores empiezan a desconfiar de ti. Tus cartas de Beneficio rendirán menos mientras tu ética esté tan baja.'); if(p.id===HUMAN_INDEX) state.toast = '😠 Tu mala reputación está espantando a los patrocinadores.'; }
  else if(tier==='alta'){ pushLog('😇 '+p.name+': te has ganado una reputación intachable. Tus cartas de Comunidad rendirán más mientras la mantengas.'); if(p.id===HUMAN_INDEX) state.toast = '😇 Tu buena reputación potencia tus colaboraciones.'; }
  else if(prev==='baja'){ pushLog('🙂 '+p.name+': tu reputación se está recuperando.'); }
  else if(prev==='alta'){ pushLog('😐 '+p.name+': tu reputación intachable empieza a diluirse.'); }
}
function resolveBenefitEffect(cardKey, actor, log){
  const card = CARD_DEFS[cardKey];
  const roll = rollDie();
  const outcome = roll<=3 ? 'half':'full';
  let mult = outcome==='half'?0.5:1;
  if(actor.flags.halfNextCard){ mult*=0.5; actor.flags.halfNextCard=false; log.push('(Sabotaje previo: reducido a la mitad)'); }
  if(getEthicsTier(actor.etica)==='baja' && card.primary && card.primary.seguidores){
    mult *= 0.6;
    log.push('(reputación baja: los patrocinadores desconfían, efecto reducido)');
  }
  applyDelta(actor, card.primary, mult, log, actor.name);
  applyDelta(actor, card.secondary, 1, log, actor.name);
  return { roll, outcome };
}
function resolveComunidadEffect(cardKey, actor, target, log){
  const card = CARD_DEFS[cardKey];
  let mult = state.roundFlags.comunidadDouble ? 2 : 1;
  const highRep = getEthicsTier(actor.etica)==='alta';
  if(highRep) mult *= 1.5;
  if(card.both){ applyDelta(actor, card.both, mult, log, actor.name); if(target) applyDelta(target, card.both, mult, log, target.name); }
  else if(card.other && target){ applyDelta(target, card.other, mult, log, target.name); }
  if(highRep) log.push('(reputación alta: tu buena fama potencia la colaboración)');
  if(state.roundFlags.comunidadBonus){ wildcardGrant(actor, 2); log.push(actor.name+' gana 2 fichas blancas extra (Reto Viral Positivo)'); }
}

function isCardBlocked(cardKey){
  const card = CARD_DEFS[cardKey];
  if(state.roundFlags.noAttacks && card.cat==='ataque') return true;
  if(state.roundFlags.blockedCard && cardKey===state.roundFlags.blockedCard) return true;
  return false;
}

/* ============================ TURNO HUMANO ============================ */
function previewCard(handIdx){
  if(state.phase!=='HUMAN_TURN') return;
  state.previewCard = handIdx;
  render();
}
function closePreview(){ state.previewCard=null; render(); }

function playFaceUp(handIdx){
  const human = state.players[HUMAN_INDEX];
  const card = human.hand[handIdx];
  const def = CARD_DEFS[card.key];
  if(def.cat==='defensa') return; // las de defensa solo van boca abajo
  if(def.cat==='ataque' || def.cat==='comunidad'){
    state.targetPick = { handIdx, mode:'play' };
    state.previewCard = null;
    render();
    return;
  }
  human.hand.splice(handIdx,1);
  const log = [];
  const res = resolveBenefitEffect(card.key, human, log);
  state.discard.push(card);
  finishHumanAction(card, def, log, res);
}
function placeFaceDown(handIdx){
  const human = state.players[HUMAN_INDEX];
  if(human.faceDown.length>=2) return;
  const card = human.hand.splice(handIdx,1)[0];
  const def = CARD_DEFS[card.key];
  human.faceDown.push(card);
  state.previewCard = null;
  state.turnActionsUsed++;
  if(def.cat==='defensa'){
    const attackName = CARD_DEFS[def.counters].name;
    state.defenseInfoModal = { cardName: def.name, attackName };
  } else {
    state.toast = 'Colocaste "'+def.name+'" boca abajo. Actívala cuando quieras tocándola.';
    setTimeout(()=>{ state.toast=null; render(); }, 2600);
  }
  render();
  checkWinLoss();
}
function closeDefenseInfo(){ state.defenseInfoModal = null; render(); }
function chooseTarget(targetId){
  const human = state.players[HUMAN_INDEX];
  if(state._activatingFaceDownCard){
    const card = state._activatingFaceDownCard;
    const def = CARD_DEFS[card.key];
    const target = state.players[targetId];
    const log = [];
    if(def.cat==='ataque'){
      const res = resolveAttackEffect(card.key, human, target, log);
      state.discard.push(card);
      state.diceResult = { card, def, log, dice: res };
    } else {
      resolveComunidadEffect(card.key, human, target, log);
      state.discard.push(card);
      state.diceResult = { card, def, log, dice: null };
    }
    human.lastPlayed = card;
    state._activatingFaceDownCard = null;
    state.targetPick = null;
    state.phase = 'DICE_RESULT';
    render();
    if(state.diceResult.dice) setTimeout(animateDie, 50);
    checkWinLoss();
    return;
  }
  const tp = state.targetPick;
  const target = state.players[targetId];
  const card = human.hand.splice(tp.handIdx,1)[0];
  const def = CARD_DEFS[card.key];
  const log = [];
  if(def.cat==='ataque'){
    const res = resolveAttackEffect(card.key, human, target, log);
    state.discard.push(card);
    state.targetPick = null;
    finishHumanAction(card, def, log, res);
  } else {
    resolveComunidadEffect(card.key, human, target, log);
    state.discard.push(card);
    state.targetPick = null;
    finishHumanAction(card, def, log, null);
  }
}
function finishHumanAction(card, def, log, diceResult){
  state.players[HUMAN_INDEX].lastPlayed = card;
  state.diceResult = { card, def, log, dice: diceResult };
  state.turnActionsUsed++;
  state.phase = 'DICE_RESULT';
  render();
  if(diceResult) setTimeout(animateDie, 50);
  checkWinLoss();
}
function closeDiceResult(){
  state.diceResult = null;
  state.phase = 'HUMAN_TURN';
  render();
}
function activateFaceDown(idx){
  const human = state.players[HUMAN_INDEX];
  const card = human.faceDown[idx];
  const def = CARD_DEFS[card.key];
  if(def.cat==='ataque' || def.cat==='comunidad'){
    human.faceDown.splice(idx,1);
    state._activatingFaceDownCard = card;
    render();
    return;
  }
  human.faceDown.splice(idx,1);
  const log = [];
  const res = resolveBenefitEffect(card.key, human, log);
  state.discard.push(card);
  human.lastPlayed = card;
  state.diceResult = { card, def, log, dice: res };
  state.phase = 'DICE_RESULT';
  render();
  setTimeout(animateDie, 50);
  checkWinLoss();
}
function endHumanTurn(){ startAITurns(); }

/* ============================ IA ============================ */
function startAITurns(){
  state.aiTurnQueue = [1,2,3];
  processNextAITurn();
}
function aiPickCard(ai){
  const playable = ai.hand.filter(c => CARD_DEFS[c.key].cat!=='defensa' && !isCardBlocked(c.key));
  if(!playable.length) return null;
  const attacks = playable.filter(c=>CARD_DEFS[c.key].cat==='ataque');
  const benefits = playable.filter(c=>CARD_DEFS[c.key].cat==='beneficio');
  const comunidad = playable.filter(c=>CARD_DEFS[c.key].cat==='comunidad');
  const r = Math.random();
  if(attacks.length && r<0.4) return attacks[Math.floor(Math.random()*attacks.length)];
  if(benefits.length && r<0.75) return benefits[Math.floor(Math.random()*benefits.length)];
  if(comunidad.length) return comunidad[Math.floor(Math.random()*comunidad.length)];
  return playable[Math.floor(Math.random()*playable.length)];
}
function aiPickTarget(ai, card){
  const others = state.players.filter(p=>p!==ai && !p.bustedOut && !p.won);
  if(!others.length) return null;
  if(card.key==='bots' || card.key==='doxxing') return state.players[HUMAN_INDEX];
  const human = state.players[HUMAN_INDEX];
  if(!human.bustedOut && !human.won && Math.random()<0.65) return human;
  return others[Math.floor(Math.random()*others.length)];
}
function processNextAITurn(){
  while(state.aiTurnQueue.length){
    const idx = state.aiTurnQueue[0];
    const ai = state.players[idx];
    if(ai.bustedOut || ai.won){ state.aiTurnQueue.shift(); continue; }
    const card = aiPickCard(ai);
    if(card){
      const def = CARD_DEFS[card.key];
      const cardIdx = ai.hand.findIndex(c=>c.uid===card.uid);
      if(def.cat==='beneficio'){
        ai.hand.splice(cardIdx,1);
        const log = [];
        resolveBenefitEffect(card.key, ai, log);
        state.discard.push(card);
        ai.lastPlayed = card;
        if(log.length) pushLog('💰 '+ai.name+' jugó '+def.name+': '+log.join(', '));
      } else {
        const target = aiPickTarget(ai, def);
        if(!target){ state.aiTurnQueue.shift(); continue; }
        ai.hand.splice(cardIdx,1);
        if(def.cat==='ataque'){
          const hasDefense = target.id===HUMAN_INDEX && target.faceDown.some(c=>CARD_DEFS[c.key].counters===card.key);
          if(hasDefense){
            state.phase = 'DEFENSE_PROMPT';
            state.defensePrompt = { aiIdx:idx, cardKey:card.key, targetId:target.id };
            render();
            return; // se detiene aquí: el humano decide AL INSTANTE si se defiende
          }
          const log = [];
          const res = resolveAttackEffect(card.key, ai, target, log);
          state.discard.push(card);
          ai.lastPlayed = card;
          pushLog('⚔️ '+ai.name+' usó '+def.name+' contra '+target.name+' (dado '+res.roll+', '+res.outcome+'): '+log.join(', '));
        } else {
          const log = [];
          resolveComunidadEffect(card.key, ai, target, log);
          state.discard.push(card);
          ai.lastPlayed = card;
          pushLog('🤝 '+ai.name+' usó '+def.name+' con '+target.name+': '+log.join(', '));
        }
      }
    }
    state.aiTurnQueue.shift();
    if(checkWinLoss()) return;
  }
  endRound();
}
function resolveDefensePrompt(useDefense){
  const dp = state.defensePrompt;
  const ai = state.players[dp.aiIdx];
  const human = state.players[HUMAN_INDEX];
  const def = CARD_DEFS[dp.cardKey];
  if(useDefense){
    const didx = human.faceDown.findIndex(c=>CARD_DEFS[c.key].counters===dp.cardKey);
    const defCard = human.faceDown.splice(didx,1)[0];
    state.discard.push(defCard);
    human.lastPlayed = defCard;
    const log = [];
    if(dp.cardKey==='filtracion'){
      applyDelta(ai, CARD_DEFS['filtracion'].primary, 1, log, ai.name);
      applyDelta(ai, CARD_DEFS['filtracion'].secondary, 1, log, ai.name);
    }
    pushLog('🛡️ '+human.name+' anuló '+def.name+' con '+CARD_DEFS[defCard.key].name+(log.length?': '+log.join(', '):''));
    state.toast = '🛡️ Anulaste el ataque con '+CARD_DEFS[defCard.key].name+'.';
  } else {
    const log = [];
    const res = resolveAttackEffect(dp.cardKey, ai, human, log);
    ai.lastPlayed = { key: dp.cardKey };
    pushLog('⚔️ '+ai.name+' usó '+def.name+' contra '+human.name+' (dado '+res.roll+', '+res.outcome+'): '+log.join(', '));
    state.toast = ai.name+' te atacó con '+def.name+'.';
  }
  state.defensePrompt = null;
  state.aiTurnQueue.shift();
  render();
  setTimeout(()=>{ state.toast=null; render(); }, 2600);
  if(!checkWinLoss()) processNextAITurn();
}

/* ============================ FIN DE RONDA / PARTIDA ============================ */
function endRound(){
  state.players.forEach(p=>{ if(!p.bustedOut && !p.won) refillHand(p); });
  state.roundResult = { round: state.round, log: state.roundLog.slice() };
  state.phase = 'ROUND_RESULT';
  render();
}
function nextRound(){ startRound(); }

function checkWinLoss(){
  state.players.forEach(p=>{ if(!p.bustedOut && !p.won) checkEthicsTierChange(p); });
  state.players.forEach(p=>{
    if(!p.bustedOut && !p.won && p.seguidores<=0 && p.etica<=0){ p.bustedOut = true; }
  });
  state.players.forEach(p=>{
    if(!p.bustedOut && !p.won && (p.seguidores+p.etica) >= state.mode.goal){ p.won = true; }
  });
  const winner = state.players.find(p=>p.won);
  if(winner){ endMatch('goal', winner); return true; }
  const active = activePlayers();
  if(active.length<=1){
    endMatch('lastStanding', active[0] || null);
    return true;
  }
  return false; // el juego sigue: alguien pudo quedar eliminado sin que la partida termine
}
function endMatch(reason, winner){
  state.phase = 'MATCH_END';
  state.winnerInfo = { reason, winner };
  render();
}

