import { useState, useMemo } from "react";

const DPR_DATA = [
  { grid: "01.001 C", title: "FAST PROCESS SHRINKAGE", section: "01" },
  { grid: "01.002 D", title: "PROCESS SHRINKAGE", section: "01" },
  { grid: "01.003 D", title: "INDUSTRIALIZATION OF THE PATTERN", section: "01" },
  { grid: "01.017 A", title: "SHRINKAGE PROCESS FOR WASHED / DYED GARMENT", section: "01" },
  { grid: "01.018 A", title: "HEAT SHRINKAGE PROCESS FOR MARKING PANELS", section: "01" },
  { grid: "01.019 A", title: "SHRINKAGE PROCESS FOR WASHED CAP AND HAT", section: "01" },
  { grid: "02.001 B", title: "LABELLING OF RECEIVED GOODS", section: "02" },
  { grid: "02.002 B", title: "FABRIC QUANTITY AND PACKAGING QUALITY CONTROL", section: "02" },
  { grid: "02.003 A", title: "ACCESSORIES QUANTITY AND PACKAGING QUALITY CONTROL", section: "02" },
  { grid: "02.004 A", title: "FABRIC CONTROL", section: "02" },
  { grid: "02.005 A", title: "GOODS IDENTIFICATION IN CONTROL AREA", section: "02" },
  { grid: "02.006 C", title: "RFID CONTROL", section: "02" },
  { grid: "02.007 G", title: "FABRIC TAPABILITY TEST", section: "02" },
  { grid: "02.008 A", title: "DOWN RECEPTION", section: "02" },
  { grid: "02.010 A", title: "SUBLIMATION PAPER SHEET RECEPTION", section: "02" },
  { grid: "02.011 A", title: "DYNAMIC FREQUENCY CONTROL OF FABRIC & ACCESSORIES", section: "02" },
  { grid: "02.012 A", title: "FABRIC & ACCESSORIES CONTROL", section: "02" },
  { grid: "02.013 B", title: "SEAM TAPE CONTROL", section: "02" },
  { grid: "02.015 A", title: "FABRIC AND ACCESSORIES CONFORMITY CONTROL WITH INTERNAL TAG SYSTEM", section: "02" },
  { grid: "02.016 A", title: "PADDING CONTROL", section: "02" },
  { grid: "02.017 A", title: "AUTOMATIC FABRIC INSPECTION ROBOT (with cameras)", section: "02" },
  { grid: "02.020 A", title: "RECEPTION & CONTROL", section: "02" },
  { grid: "02.021 A", title: "DOCUMENT CHECK", section: "02" },
  { grid: "02.022 B", title: "LABEL IDENTIFICATION", section: "02" },
  { grid: "02.023 A", title: "MIX YARN IN BOX", section: "02" },
  { grid: "02.024 A", title: "QUALITY YARN CONTROL", section: "02" },
  { grid: "02.026 A", title: "GENERAL STORAGE CONDITIONS", section: "02" },
  { grid: "03.001 A", title: "FABRIC STORAGE", section: "03" },
  { grid: "03.002 A", title: "FABRIC STORAGE (ROLLS)", section: "03" },
  { grid: "03.003 B", title: "FABRIC ROLLS ARE STORED BY WIDTH", section: "03" },
  { grid: "03.004 B", title: "FABRIC STORAGE MANAGEMENT", section: "03" },
  { grid: "03.005 A", title: "STORAGE ADDRESSING", section: "03" },
  { grid: "03.007 D", title: "HEAT TRANSFER LABEL STORAGE", section: "03" },
  { grid: "03.008 D", title: "HEAT TRANSFER LABEL STORAGE (ROLLS)", section: "03" },
  { grid: "03.009 E", title: "BONDING FILM STORAGE", section: "03" },
  { grid: "03.010 C", title: "SEAM TAPES STORAGE CONDITION", section: "03" },
  { grid: "03.011 A", title: "DOWN STORAGE CONDITIONS", section: "03" },
  { grid: "03.013 A", title: "SUBLIMATION PAPER SHEET STORAGE", section: "03" },
  { grid: "03.015 B", title: "AUTOMATIC FABRIC & ACCESSORIES STORAGE", section: "03" },
  { grid: "03.024 A", title: "SEMI FINISHED GOODS TRACEABILITY", section: "03" },
  { grid: "03.025 A", title: "SEMI FINISHED GOODS WAREHOUSE STORAGE", section: "03" },
  { grid: "04.001 D", title: "RELAXING PROCEDURE", section: "04" },
  { grid: "04.002 B", title: "RELAXING TOOLS", section: "04" },
  { grid: "04.003 B", title: "AUTOMATIC RELAXING MACHINE", section: "04" },
  { grid: "04.005 A", title: "RELAXING MANAGEMENT BY DIGITAL SYSTEM", section: "04" },
  { grid: "05.001 A", title: "SPREADING TABLE BASIC REQUIREMENTS", section: "05" },
  { grid: "05.002 B", title: "SPREADING TABLE LENGTH", section: "05" },
  { grid: "05.003 A", title: "SPREADING MADE ACCORDING TO FABRIC WIDTHS", section: "05" },
  { grid: "05.004 B", title: "AUTOMATIC SPREADING", section: "05" },
  { grid: "05.005 A", title: "MAINTENANCE OF SPREADING MATERIALS AND TABLE", section: "05" },
  { grid: "05.006 A", title: "NEEDLE TABLE", section: "05" },
  { grid: "05.007 A", title: "SPREADING PROCESS", section: "05" },
  { grid: "05.008 B", title: "SPREADING PROCESS (ADVANCED)", section: "05" },
  { grid: "05.009 B", title: "LAMINATED / COATED FABRIC SPREADING", section: "05" },
  { grid: "05.010 A", title: "RECOMMENDED LAY HEIGHT & LENGTH", section: "05" },
  { grid: "05.011 B", title: "FABRIC DEFECT MANAGEMENT WHEN SPREADING", section: "05" },
  { grid: "05.012 A", title: "FABRIC DEFECT MANAGEMENT WHEN SPREADING (B)", section: "05" },
  { grid: "05.013 B", title: "FABRIC DEFECT MANAGEMENT WHEN SPREADING (C)", section: "05" },
  { grid: "05.014 C", title: "SELVEDGES AND END OF LAYERS ALIGNMENT", section: "05" },
  { grid: "05.016 B", title: "MARKER SET UP FOR LAMINATED / COATED FABRIC", section: "05" },
  { grid: "05.017 A", title: "END OF ROLL MANAGEMENT", section: "05" },
  { grid: "05.018 B", title: "SPREADING REPORT", section: "05" },
  { grid: "05.019 A", title: "LAY IS MOVED FLAT", section: "05" },
  { grid: "05.021 A", title: "BLOWING SPREADING TABLE", section: "05" },
  { grid: "05.024 C", title: "CUTTING FEEDING KANBAN SYSTEM", section: "05" },
  { grid: "05.025 A", title: "CUTTING FEEDING KANBAN SYSTEM WITH RFID", section: "05" },
  { grid: "05.026 A", title: "SPREADING MANAGEMENT BY DIGITAL SYSTEM", section: "05" },
  { grid: "06.001 B", title: "MARKER PRINTING", section: "06" },
  { grid: "06.002 B", title: "PAPER MARKER STORAGE & IDENTIFICATION", section: "06" },
  { grid: "06.003 B", title: "PANEL CUTTING DIRECTION", section: "06" },
  { grid: "06.004 B", title: "PANEL IDENTIFICATION & CUTTING DIRECTION", section: "06" },
  { grid: "06.005 B", title: "MARKER OPTIMISATION, PANEL POSITION", section: "06" },
  { grid: "06.007 A", title: "MARKER TRACING", section: "06" },
  { grid: "06.008 A", title: "KEEPING PAPER ON THE LAY", section: "06" },
  { grid: "06.009 E", title: "ACCURACY OF CUTTING", section: "06" },
  { grid: "06.011 D", title: "ACCURACY OF NOTCHES", section: "06" },
  { grid: "06.012 A", title: "BLADES MAINTENANCE", section: "06" },
  { grid: "06.013 A", title: "AUTO CUTTING AND MANUAL BUNDLING", section: "06" },
  { grid: "06.014 A", title: "AUTO CUTTING AND AUTO BUNDLING", section: "06" },
  { grid: "06.015 A", title: "CUTTING DIRECTION FOR SMALL PIECES ON AUTOMATIC CUTTING MACHINE", section: "06" },
  { grid: "06.016 A", title: "SEPARATION BETWEEN CUT PIECES AND WASTAGES", section: "06" },
  { grid: "06.021 F", title: "CONTROL OF CUT PIECES", section: "06" },
  { grid: "06.022 A", title: "CUTTING OF A BINDING ROLL", section: "06" },
  { grid: "06.023 A", title: "QUALITY OF THE BINDING", section: "06" },
  { grid: "06.024 A", title: "MARKER ALIGNMENT", section: "06" },
  { grid: "06.026 A", title: "SHRINKAGE REPORT", section: "06" },
  { grid: "06.027 A", title: "CONSUMPTION MANAGEMENT BY SYSTEM", section: "06" },
  { grid: "06.029 A", title: "SEAMLESS CUTTING PROCESS", section: "06" },
  { grid: "07.100 B", title: "FUSIBLE INTERLINING APPLICATION PARAMETERS", section: "07" },
  { grid: "07.101 A", title: "FUSIBLE INTERLINING SOP", section: "07" },
  { grid: "07.102 B", title: "FUSING MACHINE CONTROL PROCEDURE", section: "07" },
  { grid: "07.103 A", title: "THERMOFUSING MATERIALS", section: "07" },
  { grid: "07.201 A", title: "FABRIC MOULDING WORKSTATION", section: "07" },
  { grid: "07.202 A", title: "SOP AVAILABLE ON THE FABRIC MOULDING MACHINE", section: "07" },
  { grid: "07.203 A", title: "MOULDING PARAMETER MAINTENANCE & CALIBRATION", section: "07" },
  { grid: "07.204 B", title: "FABRIC CUPS CONTROL", section: "07" },
  { grid: "07.205 D", title: "MOULDING PARAMETERS VALIDATION", section: "07" },
  { grid: "07.206 A", title: "FOAM CUP CONTROL BEFORE ASSEMBLY", section: "07" },
  { grid: "07.221 A", title: "FOAM MOULDING WORKSTATION", section: "07" },
  { grid: "07.224 A", title: "POSITION OF THE FOAM ON THE MOULDING MACHINE", section: "07" },
  { grid: "08.001 C", title: "CUT PIECES STORAGE", section: "08" },
  { grid: "08.002 B", title: "TRACEABILITY FOR PIECES WITH MARKING", section: "08" },
  { grid: "08.003 B", title: "BUNDLES & IDENTIFICATION", section: "08" },
  { grid: "08.004 A", title: "BUNDLES & IDENTIFICATION (ADVANCED)", section: "08" },
  { grid: "08.005 A", title: "BUNDLE PREPARATION", section: "08" },
  { grid: "08.006 C", title: "LINE FEEDING - KANBAN SYSTEM", section: "08" },
  { grid: "08.007 B", title: "LAMINATED / COATED FABRIC BUNDLING", section: "08" },
  { grid: "08.009 B", title: "CUT PIECES DEFECT MANAGEMENT WHEN BUNDLING", section: "08" },
  { grid: "08.011 A", title: "AUTOMATIC BUNDLE NUMBERING FOR IDENTIFICATION", section: "08" },
  { grid: "09.100 B", title: "APPLICATION PARAMETERS CONSISTENT TO HTL SUPPLIER REQUIREMENTS", section: "09" },
  { grid: "09.101 D", title: "PRESS MAINTENANCE & CALIBRATION", section: "09" },
  { grid: "09.102 B", title: "HEAT TRANSFER PRESS", section: "09" },
  { grid: "09.103 A", title: "HTL APPLICATION OPTIMISATION", section: "09" },
  { grid: "09.105 D", title: "HEAT TRANSFER LABEL APPLICATION", section: "09" },
  { grid: "09.106 A", title: "HTL POSITION UNDER PRESS", section: "09" },
  { grid: "09.107 A", title: "HTL POSITION UNDER PRESS (B)", section: "09" },
  { grid: "09.108 B", title: "SILICON PAD USE", section: "09" },
  { grid: "09.109 A", title: "SELF CONTROL ACCORDING VISUAL INSTRUCTIONS", section: "09" },
  { grid: "09.110 C", title: "HTL VALIDATION OF SETTING PARAMETERS", section: "09" },
  { grid: "09.111 C", title: "QUALITY CONTROL OF HTL BEFORE BULK", section: "09" },
  { grid: "09.112 A", title: "HTL APPLICATION WITH LASER", section: "09" },
  { grid: "09.113 A", title: "AUTOMATIC HT APPLICATION WITH ROBOT & CAROUSEL", section: "09" },
  { grid: "09.201 A", title: "EMBROIDERY PROCESS SETTINGS", section: "09" },
  { grid: "09.301 C", title: "MAINTAINING PRINT WORKSHOP", section: "09" },
  { grid: "09.303 C", title: "SILK SCREEN PREPARATION", section: "09" },
  { grid: "09.305 D", title: "SCREEN PREPARATION MANUAL COATING", section: "09" },
  { grid: "09.306 A", title: "SCREEN PREPARATION AUTOMATIC COATING", section: "09" },
  { grid: "09.307 C", title: "SQUEEGEE SELECTION & MAINTENANCE", section: "09" },
  { grid: "09.308 G", title: "CURING & DRYING EQUIPMENTS", section: "09" },
  { grid: "09.309 E", title: "CURING & DRYING MACHINE MAINTENANCE & CONTROL", section: "09" },
  { grid: "09.310 A", title: "CURING & DRYING MACHINE RECOMMENDATIONS", section: "09" },
  { grid: "09.311 A", title: "MACHINE REQUIREMENTS ACCORDING TO PRINT EFFECT", section: "09" },
  { grid: "09.312 A", title: "MACHINE RECOMMENDATIONS ACCORDING TO PRINT EFFECT", section: "09" },
  { grid: "09.313 B", title: "RUBBER PRINTED POLYESTER AND CO/PES FABRICS", section: "09" },
  { grid: "09.314 A", title: "AUTOMATIC SCREEN MAKING", section: "09" },
  { grid: "09.315 A", title: "AUTOMATIC PRINTING CAROUSEL", section: "09" },
  { grid: "09.317 A", title: "MESH DENSITY SELECTION", section: "09" },
  { grid: "09.402 A", title: "PRESS MAINTENANCE & CALIBRATION (SUBLIMATION)", section: "09" },
  { grid: "09.403 A", title: "SUBLIMATION SOP AT THE WORK STATION", section: "09" },
  { grid: "09.404 A", title: "SELF CONTROL FOR SUBLIMATION", section: "09" },
  { grid: "09.405 A", title: "VALIDITY TEST FOR SUBLIMATION PAPER", section: "09" },
  { grid: "09.501 A", title: "BEADS & LOOSE STONES ATTACHMENTS WITH SEMI AUTO MACHINE", section: "09" },
  { grid: "10.101 B", title: "CURATIVE MAINTENANCE", section: "10" },
  { grid: "10.102 A", title: "PREVENTIVE MAINTENANCE", section: "10" },
  { grid: "10.103 A", title: "PREDICTIVE MAINTENANCE", section: "10" },
  { grid: "10.104 A", title: "SEWING ENVIRONMENT", section: "10" },
  { grid: "10.105 E", title: "NEEDLE SELECTION", section: "10" },
  { grid: "10.107 C", title: "OVERLOCK WORKMANSHIP ADJUSTMENT", section: "10" },
  { grid: "10.108 A", title: "ERGONOMY OF THE WORKING STATION", section: "10" },
  { grid: "10.109 E", title: "FLAT LOCK WORKMANSHIP ADJUSTMENT", section: "10" },
  { grid: "10.110 A", title: "SEAM ORIENTATION", section: "10" },
  { grid: "10.111 E", title: "STITCH DENSITY FOR ASSEMBLY", section: "10" },
  { grid: "10.112 B", title: "LABELS / RFID ASSEMBLING AND POSITIONING", section: "10" },
  { grid: "10.114 B", title: "STITCHING INSPECTION & EVALUATION", section: "10" },
  { grid: "10.115 B", title: "ASSEMBLY WORKSHOP CONDITIONS FOR LIGHT LAMINATED/COATED FABRIC", section: "10" },
  { grid: "10.116 C", title: "ZIP ASSEMBLY", section: "10" },
  { grid: "10.117 B", title: "END OF LINE CONTROL", section: "10" },
  { grid: "10.119 A", title: "END LINE CONTROL WORKSTATION", section: "10" },
  { grid: "10.120 D", title: "LIGHT MACHINE FOR FLAT SEAM CONTROL", section: "10" },
  { grid: "10.121 C", title: "GENERALITIES FOR ELASTIC ASSEMBLY", section: "10" },
  { grid: "10.123 B", title: "BROKEN NEEDLE MANAGEMENT", section: "10" },
  { grid: "10.125 A", title: "OVERLOCK WORKMANSHIP ADJUSTMENT (B)", section: "10" },
  { grid: "10.126 A", title: "CRITICAL OPERATION DEFINITION", section: "10" },
  { grid: "10.127 A", title: "STANDARD OPERATING PROCEDURE", section: "10" },
  { grid: "10.128 B", title: "FACTORY LAY OUT", section: "10" },
  { grid: "10.129 A", title: "LINE FEEDING & EVACUATION AREA", section: "10" },
  { grid: "10.130 B", title: "LINE FEEDING & BUNDLE FLOW", section: "10" },
  { grid: "10.132 A", title: "LINE PRODUCTION ORGANIZATION", section: "10" },
  { grid: "10.133 A", title: "LINE FEEDING & BUNDLE FLOW (B)", section: "10" },
  { grid: "10.134 A", title: "END OF LINE CONTROL WITH RFID SYSTEM", section: "10" },
  { grid: "10.136 A", title: "AUTOMATIC ELASTIC CUT AND SEW", section: "10" },
  { grid: "10.137 A", title: "AUTOMATIC SEWING MACHINE WITH TEMPLATE", section: "10" },
  { grid: "10.149 A", title: "AUTOMATIC DRAWSTRING INSERTION", section: "10" },
  { grid: "10.150 A", title: "AUTOMATIC LABELS DISTRIBUTION & SEWING", section: "10" },
  { grid: "10.151 A", title: "AUTOMATIC NEEDLE DISPENSER", section: "10" },
  { grid: "10.201 A", title: "LOCKSTITCH MACHINE (One needle 301 or two needles 301/2)", section: "10" },
  { grid: "10.202 B", title: "LOCKSTITCH MACHINE ADJUSTMENT (301)", section: "10" },
  { grid: "10.203 B", title: "OVERLOCK MACHINE 3-4 threads (504-514)", section: "10" },
  { grid: "10.204 B", title: "OVERLOCK 5 THREADS MACHINE (516)", section: "10" },
  { grid: "10.205 A", title: "OVERLOCK ADJUSTMENT (504/514/516)", section: "10" },
  { grid: "10.206 B", title: "COVERSTITCH MACHINE (406/407/602/605)", section: "10" },
  { grid: "10.208 A", title: "CHAINSTITCH MACHINE (401)", section: "10" },
  { grid: "10.209 A", title: "FLAT SEAMER MACHINE (607)", section: "10" },
  { grid: "10.210 A", title: "BINDING MACHINE (Coverstitch) (401/406/407/602/605)", section: "10" },
  { grid: "10.211 A", title: "ZIG ZAG STITCHING MACHINE (304)", section: "10" },
  { grid: "10.212 A", title: "BUTTON HOLE MACHINE (304)", section: "10" },
  { grid: "10.213 A", title: "BUTTON SEWING MACHINE (304)", section: "10" },
  { grid: "10.215 A", title: "BARTACK MACHINE (304)", section: "10" },
  { grid: "10.217 A", title: "FEED OF THE ARM FOLDING MACHINE", section: "10" },
  { grid: "10.220 C", title: "TAPING MACHINE ADJUSTMENT", section: "10" },
  { grid: "10.300 B", title: "POCKET BAG ASSEMBLY FOR WOVEN", section: "10" },
  { grid: "10.301 B", title: "BARTACK POSITION AT THE CROTCH (304)", section: "10" },
  { grid: "10.302 A", title: "CROTCH ASSEMBLY", section: "10" },
  { grid: "10.303 A", title: "FOLDING ASSEMBLY WITH LOCKSTITCH FOR BOARD SHORT", section: "10" },
  { grid: "10.305 A", title: "FOLDING ASSEMBLY WITH FOLDING MACHINE", section: "10" },
  { grid: "10.306 A", title: "WAIST BAND ASSEMBLY WITH MULTI NEEDLES CHAINSTITCH MACHINE", section: "10" },
  { grid: "10.309 A", title: "ASSEMBLING OF AN ELASTIC WAIST BAND WITH AUTOMATIC INSERTION OF THE ELASTIC", section: "10" },
  { grid: "10.310 B", title: "FLY ZIPPER ASSEMBLY", section: "10" },
  { grid: "10.311 A", title: "ASSEMBLY OF A ROUNDED BINDING ELASTIC", section: "10" },
  { grid: "10.314 A", title: "ASSEMBLY OF INSIDE BINDING COLLAR BAND", section: "10" },
  { grid: "10.315 A", title: "ASSEMBLY OF A V NECKLINE WITH BINDING", section: "10" },
  { grid: "10.316 A", title: "ASSEMBLY OF V NECKLINE WITH BAND", section: "10" },
  { grid: "10.319 A", title: "NOTCH DURING STITCHING FOR WOVEN", section: "10" },
  { grid: "10.320 B", title: "BARTACK POSITION ON THE POCKETS", section: "10" },
  { grid: "10.322 B", title: "BOTTOM HEM FOR KNIT PRODUCT", section: "10" },
  { grid: "10.323 A", title: "AUTOMATIC HEM AT GARMENT'S BOTTOM FOR BODY SIZE", section: "10" },
  { grid: "10.325 A", title: "ROUNDED BINDING FOR TEE SHIRT", section: "10" },
  { grid: "10.326 A", title: "ROUNDED LIGHT BINDING FOR TEE SHIRT", section: "10" },
  { grid: "10.327 A", title: "BARTACK POSITION ON THE STRAPS (304)", section: "10" },
  { grid: "10.328 A", title: "RUBBER BAND JUNCTION", section: "10" },
  { grid: "10.329 A", title: "PAD INSERTION FOR CUPS", section: "10" },
  { grid: "10.330 A", title: "BARTACK AT THE JOINING FOR SWIMWEAR", section: "10" },
  { grid: "10.331 B", title: "ROUNDED BINDING FOR SWIMWEAR", section: "10" },
  { grid: "10.332 A", title: "ASSEMBLY OF A YOKE WITH APPLIED BRAID", section: "10" },
  { grid: "10.333 A", title: "BLOCKED FABRIC ASSEMBLY BETWEEN CUPS", section: "10" },
  { grid: "10.334 A", title: "ENDING STRAP KNOTS ASSEMBLY FOR SWIMWEAR", section: "10" },
  { grid: "10.340 A", title: "TEMPORARY STITCH", section: "10" },
  { grid: "10.341 A", title: "PREFIXING WITH ULTRA SONIC", section: "10" },
  { grid: "10.346 B", title: "BRAID / CORD CLASSIC ASSEMBLY", section: "10" },
  { grid: "10.347 A", title: "WIRE INSERTION", section: "10" },
  { grid: "10.348 A", title: "WIRE CASING ASSEMBLY", section: "10" },
  { grid: "10.349 A", title: "BLOCKED ASSEMBLY FOR CUPS", section: "10" },
  { grid: "10.354 A", title: "SQUARE GUSSET ASSEMBLY", section: "10" },
  { grid: "10.356 A", title: "FINISHING OF LINING JACKET ASSEMBLY", section: "10" },
  { grid: "10.357 B", title: "BUTTON HOLE POSITION", section: "10" },
  { grid: "10.358 A", title: "INVISIBLE ZIP ASSEMBLY FOR HALF OPENING", section: "10" },
  { grid: "10.361 B", title: "PADDING ASSEMBLY FOR CYCLING SHORTS", section: "10" },
  { grid: "10.362 A", title: "ASSEMBLY OF A RIB WITH ELASTIC", section: "10" },
  { grid: "10.363 E", title: "FRONT CROTCH ASSEMBLY FOR PANTS WITH FLY", section: "10" },
  { grid: "10.364 A", title: "AIR FEEDING TO AVOID FABRIC CURLING WHILE SEWING", section: "10" },
  { grid: "10.367 A", title: "FRONT ZIPPER ASSEMBLY", section: "10" },
  { grid: "10.368 A", title: "HALF OPENING ZIPPER ASSEMBLY", section: "10" },
  { grid: "10.369 A", title: "ROUNDED SHAPE POCKET ZIPPER", section: "10" },
  { grid: "10.370 C", title: "QUILTING ASSEMBLY WITH PADDING MANUALLY", section: "10" },
  { grid: "10.371 C", title: "QUILTING WITH TEMPLATE (PADDING)", section: "10" },
  { grid: "10.373 A", title: "REPAIRABLE ZIPPER ASSEMBLY", section: "10" },
  { grid: "10.381 A", title: "AUTOMATIC COLLAR ASSEMBLY", section: "10" },
  { grid: "10.382 A", title: "AUTOMATIC TOPSTITCHING FOR VISOR", section: "10" },
  { grid: "10.386 A", title: "RECCO (SNOW REFLECTOR TAG) ATTACHMENT", section: "10" },
  { grid: "10.389 A", title: "BLIND STITCH MACHINE SETTING", section: "10" },
  { grid: "10.601 A", title: "DOWN FILLING ROOM", section: "10" },
  { grid: "10.602 A", title: "DOWN FILLING ROOM ORGANISATION", section: "10" },
  { grid: "10.603 A", title: "DOWN PREPARATION BEFORE FILLING", section: "10" },
  { grid: "10.604 A", title: "DOWN WEIGHT CONTROL", section: "10" },
  { grid: "10.605 B", title: "RELEASE THE DOWN & BALL FIBER", section: "10" },
  { grid: "10.606 A", title: "REMAINING DOWN CLEANING", section: "10" },
  { grid: "10.607 A", title: "AUTO DOWN FILLING", section: "10" },
  { grid: "10.608 A", title: "WORKSHOP CONDITIONS", section: "10" },
  { grid: "10.610 B", title: "AUTOMATIC DOWN RELEASING", section: "10" },
  { grid: "10.611 A", title: "NEEDLE AND THREAD VALIDATION FOR DOWN PRODUCTS", section: "10" },
  { grid: "10.701 A", title: "SOP: PREFIXING FOR BONDING", section: "10" },
  { grid: "10.702 C", title: "THERMOBONDING PRESS", section: "10" },
  { grid: "10.703 C", title: "SOP: THERMOBONDING WORK STATION", section: "10" },
  { grid: "10.704 C", title: "PRESS MAINTENANCE & CALIBRATION (BONDING)", section: "10" },
  { grid: "10.705 D", title: "AUTOMATIC SPECIFIC BONDING MACHINE", section: "10" },
  { grid: "10.708 B", title: "PRESS CALIBRATION", section: "10" },
  { grid: "10.709 A", title: "AUTOMATIC HOT & COOL PRESS MACHINE", section: "10" },
  { grid: "10.800 F", title: "GLOBAL TAPING PRODUCTS PROCEDURE", section: "10" },
  { grid: "10.800 H", title: "TAPING MACHINE SETTINGS", section: "10" },
  { grid: "10.801 D", title: "NOZZLE SHAPE", section: "10" },
  { grid: "10.802 C", title: "ROLLER CHOICE AND SETTING", section: "10" },
  { grid: "10.803 A", title: "TAPING MACHINE CLEANLINESS", section: "10" },
  { grid: "10.804 A", title: "NOZZLE POSITION", section: "10" },
  { grid: "10.805 A", title: "TAPE POSITION", section: "10" },
  { grid: "10.806 B", title: "FABRIC HANDLING DURING TAPING", section: "10" },
  { grid: "10.807 B", title: "SEMI-FINISHED STOCK", section: "10" },
  { grid: "10.809 C", title: "SEMI-FINISHED CONTROL PROCEDURE", section: "10" },
  { grid: "10.810 F", title: "TAPING VISUAL INSPECTION & EVALUATION", section: "10" },
  { grid: "10.812 C", title: "LEAKING TESTS FOR TAPED ASSEMBLIES", section: "10" },
  { grid: "10.813 A", title: "NOZZLE & ROLLERS MAINTENANCE", section: "10" },
  { grid: "10.814 A", title: "ROLLER MAINTENANCE", section: "10" },
  { grid: "10.815 B", title: "TAPE REINFORCEMENT FOR 3L", section: "10" },
  { grid: "10.816 E", title: "INSIDE LINK & LABELS FOR WATERPROOF GARMENTS", section: "10" },
  { grid: "10.817 B", title: "OPTIMIZED ROLLER CHOICE", section: "10" },
  { grid: "10.818 C", title: "TAPING PARAMETER ADJUSTMENTS DURING LINE LAUNCHING", section: "10" },
  { grid: "10.819 B", title: "TAPING VISUAL INSPECTION & EVALUATION (B)", section: "10" },
  { grid: "10.820 B", title: "INDIVIDUAL TRAINING PLAN FOR TAPING WORKERS", section: "10" },
  { grid: "10.821 B", title: "ZIP ASSEMBLY FOR TAPED FABRIC", section: "10" },
  { grid: "10.823 A", title: "FULL TAPED POCKET", section: "10" },
  { grid: "10.824 B", title: "OPTIMIZED NOZZLE POSITION SETTING", section: "10" },
  { grid: "10.825 A", title: "OPTIMIZED ROLLER PRESSURE SETTING", section: "10" },
  { grid: "10.827 A", title: "D MOCKUP PROCEDURE FOR TAPING", section: "10" },
  { grid: "10.828 A", title: "WASHING TESTS FOR TAPING PRODUCTS", section: "10" },
  { grid: "11.000 A", title: "FASTENER CONTROL PROCEDURE", section: "11" },
  { grid: "11.001 B", title: "FASTENER PROCESS REQUIREMENTS", section: "11" },
  { grid: "11.002 B", title: "FASTENER CONTROL PROCEDURE (B)", section: "11" },
  { grid: "11.003 B", title: "FASTENER CONTROLS", section: "11" },
  { grid: "11.004 B", title: "FASTENER SOP AVAILABLE ON THE WORKSTATION", section: "11" },
  { grid: "12.001 A", title: "IRONING MATERIALS", section: "12" },
  { grid: "12.002 B", title: "IRONING AREAS", section: "12" },
  { grid: "12.003 A", title: "IRONING TEMPERATURE", section: "12" },
  { grid: "12.004 A", title: "ADAPTED IRONING", section: "12" },
  { grid: "13.001 A", title: "PACKAGING WORKSTATION", section: "13" },
  { grid: "13.002 A", title: "PACKAGING FLOW", section: "13" },
  { grid: "13.003 B", title: "RFID CONTROL (PACKING)", section: "13" },
  { grid: "13.004 F", title: "FINISHED GOOD PACKING", section: "13" },
  { grid: "13.006 B", title: "PACKAGING FOR PRINTED PRODUCTS", section: "13" },
  { grid: "13.007 D", title: "PACKING MOLD PREVENTION", section: "13" },
  { grid: "13.008 C", title: "MOLD PREVENTION / DRYING ROOM", section: "13" },
  { grid: "13.009 A", title: "RULES FOR SIZE FOR TOP-ADULTS", section: "13" },
  { grid: "13.011 A", title: "WETSUIT MOLD PREVENTION", section: "13" },
  { grid: "14.001 A", title: "FINAL CONTROL", section: "14" },
  { grid: "14.002 C", title: "FINISHED GOODS STORAGE CONDITIONS", section: "14" },
  { grid: "14.003 A", title: "DOWN PRODUCT STORAGE CONDITIONS", section: "14" },
  { grid: "14.004 B", title: "METAL DETECTOR FOR BABY & MATERNITY GARMENT", section: "14" },
  { grid: "14.005 B", title: "RFID CONTROL (FINAL)", section: "14" },
  { grid: "14.006 A", title: "CONTAINERS LOADING / UNLOADING AREA", section: "14" },
  { grid: "15.001 B", title: "SOT (SUPPLIER OPERATING TIME)", section: "15" },
  { grid: "15.002 B", title: "OWE & EFFICIENCY CALCULATION", section: "15" },
  { grid: "15.003 B", title: "EFFICIENCY CALCULATION FOR ONE WORKSTATION", section: "15" },
  { grid: "15.004 A", title: "PRODUCTION LINE BALANCING", section: "15" },
  { grid: "15.005 A", title: "AUTOMATIC MEASUREMENT OF THE EFFICIENCY LINE", section: "15" },
  { grid: "15.006 A", title: "AUTOMATIC MEASUREMENT OF THE EFFICIENCY AT THE WORKSTATION", section: "15" },
  { grid: "15.007 A", title: "AUTOMATIC PRODUCTION LINE BALANCING TOOL", section: "15" },
  { grid: "15.016 A", title: "LINE LAUNCHING PREPARATION", section: "15" },
  { grid: "15.017 B", title: "LINE LAUNCHING", section: "15" },
  { grid: "15.018 A", title: "QUICK CHANGEOVER TIME", section: "15" },
  { grid: "16.001 A", title: "PRODUCTION BOARD", section: "16" },
  { grid: "16.002 B", title: "TEAM PERFORMANCE REWARD", section: "16" },
  { grid: "16.004 A", title: "SKILL MATRIX", section: "16" },
  { grid: "16.005 A", title: "VISUAL MANAGEMENT OF THE WORKSHOP", section: "16" },
  { grid: "16.006 A", title: "LINE LEADER RESPONSIBILITIES", section: "16" },
  { grid: "16.010 A", title: "VISUAL MANAGEMENT AT THE SEWING MACHINE", section: "16" },
  { grid: "16.015 A", title: "ROVING WORKERS TEAM IN PRODUCTION FLOOR", section: "16" },
  { grid: "16.016 A", title: "INDUSTRIAL ENGINEER RESPONSIBILITIES", section: "16" },
  { grid: "16.017 A", title: "INDUSTRIAL ENGINEER RESPONSIBILITIES (B)", section: "16" },
];

const SECTIONS = {
  "01": { name: "SAMPLING ROOM", icon: "🧪", color: "#FF6B35" },
  "02": { name: "RECEPTION & CONTROL", icon: "📦", color: "#F7C59F" },
  "03": { name: "STORAGE", icon: "🏪", color: "#EFEFD0" },
  "04": { name: "RELAXING", icon: "🌀", color: "#004E89" },
  "05": { name: "SPREADING", icon: "📐", color: "#1A936F" },
  "06": { name: "CUTTING", icon: "✂️", color: "#88D498" },
  "07": { name: "FUSING / THERMO MOULDING", icon: "🔥", color: "#C6DABF" },
  "08": { name: "BUNDLING", icon: "📋", color: "#F18F01" },
  "09": { name: "MARKING", icon: "🖨️", color: "#C73E1D" },
  "10": { name: "ASSEMBLING", icon: "🔧", color: "#3B1F2B" },
  "11": { name: "FASTENER", icon: "🔩", color: "#44BBA4" },
  "12": { name: "IRONING", icon: "♨️", color: "#E94F37" },
  "13": { name: "PACKING", icon: "📫", color: "#393E41" },
  "14": { name: "FINAL CONTROL & FG STORAGE", icon: "✅", color: "#3D5A80" },
  "15": { name: "METHODS", icon: "📊", color: "#98C1D9" },
  "16": { name: "MANAGEMENT", icon: "👔", color: "#6B4226" },
};

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark style={{ background: "#FFE066", color: "#1a1a1a", borderRadius: 2, padding: "0 1px" }}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function DPRApp() {
  const [view, setView] = useState("home"); // "home" | "search" | "grid" | "section" | "section-detail"
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return DPR_DATA.filter(
      (d) =>
        d.grid.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q) ||
        SECTIONS[d.section]?.name.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const gridSorted = useMemo(() => [...DPR_DATA].sort((a, b) => a.grid.localeCompare(b.grid)), []);

  const sectionItems = useMemo(() => {
    if (!activeSection) return [];
    return DPR_DATA.filter((d) => d.section === activeSection).sort((a, b) =>
      a.grid.localeCompare(b.grid)
    );
  }, [activeSection]);

  const handleSearch = (val) => {
    setSearchQuery(val);
    if (val.trim()) setView("search");
    else setView("home");
  };

  const openSection = (sectionId) => {
    setActiveSection(sectionId);
    setView("section-detail");
  };

  const openItem = (item) => {
    setSelectedItem(item);
    setView("detail");
  };

  const goHome = () => {
    setView("home");
    setSearchQuery("");
    setSelectedItem(null);
    setActiveSection(null);
  };

  const sec = activeSection ? SECTIONS[activeSection] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F5F4F0",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      color: "#1A1A1A",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #e8e6df; }
        ::-webkit-scrollbar-thumb { background: #999; border-radius: 2px; }
        .card-hover { transition: all 0.15s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.12); }
        .item-row:hover { background: #EEECEA !important; }
        .nav-btn { transition: background 0.15s; }
        .nav-btn:hover { background: rgba(255,255,255,0.15) !important; }
        .search-input:focus { outline: none; box-shadow: 0 0 0 3px rgba(26,147,111,0.3); }
        @keyframes fadeIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.25s ease forwards; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "#1A1A2E",
        padding: "0 20px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        height: 60,
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
      }}>
        <button onClick={goHome} style={{
          background: "none", border: "none", color: "#FFE066", cursor: "pointer",
          fontFamily: "inherit", fontWeight: 700, fontSize: 14, letterSpacing: 2,
          padding: "4px 8px", borderRadius: 4,
        }} className="nav-btn">
          ⬡ DPR BOOK
        </button>

        <div style={{ flex: 1, maxWidth: 480 }}>
          <input
            className="search-input"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search grid number or title... (e.g. 01.001 C, SHRINKAGE)"
            style={{
              width: "100%",
              background: "#2A2A40",
              border: "1px solid #444",
              borderRadius: 6,
              padding: "8px 14px",
              color: "#F5F4F0",
              fontFamily: "inherit",
              fontSize: 13,
            }}
          />
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setView("grid")} style={{
            background: view === "grid" ? "#FFE066" : "rgba(255,255,255,0.08)",
            border: "none", borderRadius: 5, padding: "6px 14px",
            color: view === "grid" ? "#1A1A1A" : "#CCC", cursor: "pointer",
            fontFamily: "inherit", fontSize: 12, fontWeight: 600, letterSpacing: 1,
          }} className="nav-btn">GRID</button>
          <button onClick={() => setView("section")} style={{
            background: view === "section" || view === "section-detail" ? "#FFE066" : "rgba(255,255,255,0.08)",
            border: "none", borderRadius: 5, padding: "6px 14px",
            color: view === "section" || view === "section-detail" ? "#1A1A1A" : "#CCC", cursor: "pointer",
            fontFamily: "inherit", fontSize: 12, fontWeight: 600, letterSpacing: 1,
          }} className="nav-btn">SECTION</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 20px" }}>

        {/* HOME */}
        {view === "home" && (
          <div className="fade-in">
            <div style={{ textAlign: "center", padding: "40px 0 48px" }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>⬡</div>
              <h1 style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: 28, fontWeight: 700, color: "#1A1A2E", marginBottom: 8,
              }}>
                Decathlon Production Requirements
              </h1>
              <p style={{ color: "#666", fontSize: 14, letterSpacing: 1 }}>
                {DPR_DATA.length} DPR ENTRIES — {Object.keys(SECTIONS).length} SECTIONS
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
              {Object.entries(SECTIONS).map(([id, sec]) => {
                const count = DPR_DATA.filter((d) => d.section === id).length;
                return (
                  <div
                    key={id}
                    onClick={() => openSection(id)}
                    className="card-hover"
                    style={{
                      background: "#fff",
                      borderRadius: 10,
                      padding: "18px 20px",
                      borderLeft: `5px solid ${sec.color}`,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                    }}
                  >
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{sec.icon}</div>
                    <div style={{
                      fontSize: 11, fontWeight: 700, color: sec.color,
                      letterSpacing: 2, marginBottom: 4,
                    }}>
                      SECTION {id}
                    </div>
                    <div style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontWeight: 600, fontSize: 14, color: "#1A1A2E", marginBottom: 8,
                      lineHeight: 1.3,
                    }}>
                      {sec.name}
                    </div>
                    <div style={{ fontSize: 12, color: "#888" }}>{count} entries</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SEARCH RESULTS */}
        {view === "search" && (
          <div className="fade-in">
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#888", letterSpacing: 1, marginBottom: 4 }}>
                SEARCH RESULTS
              </div>
              <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 20, color: "#1A1A2E" }}>
                {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for "{searchQuery}"
              </h2>
            </div>
            {searchResults.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                No results found. Try a different keyword.
              </div>
            ) : (
              <ItemList items={searchResults} query={searchQuery} onSelect={openItem} />
            )}
          </div>
        )}

        {/* GRID VIEW */}
        {view === "grid" && (
          <div className="fade-in">
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#888", letterSpacing: 1, marginBottom: 4 }}>BROWSE BY</div>
              <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 22, color: "#1A1A2E" }}>
                Grid Number
              </h2>
            </div>
            <ItemList items={gridSorted} onSelect={openItem} showSection />
          </div>
        )}

        {/* SECTION FOLDER VIEW */}
        {view === "section" && (
          <div className="fade-in">
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, color: "#888", letterSpacing: 1, marginBottom: 4 }}>BROWSE BY</div>
              <h2 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 22, color: "#1A1A2E" }}>
                Section / Folder
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {Object.entries(SECTIONS).map(([id, sec]) => {
                const count = DPR_DATA.filter((d) => d.section === id).length;
                return (
                  <div
                    key={id}
                    onClick={() => openSection(id)}
                    className="card-hover item-row"
                    style={{
                      background: "#fff",
                      borderRadius: 8,
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    }}
                  >
                    <div style={{
                      width: 44, height: 44, borderRadius: 8,
                      background: sec.color + "22", display: "flex",
                      alignItems: "center", justifyContent: "center", fontSize: 20,
                      flexShrink: 0,
                    }}>{sec.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: sec.color, fontWeight: 700, letterSpacing: 1.5 }}>
                        SECTION {id}
                      </div>
                      <div style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        fontWeight: 600, fontSize: 15, color: "#1A1A2E",
                      }}>{sec.name}</div>
                    </div>
                    <div style={{
                      background: sec.color + "22", color: sec.color,
                      fontWeight: 700, fontSize: 12, padding: "4px 10px",
                      borderRadius: 20, letterSpacing: 1,
                    }}>
                      {count} DPRs
                    </div>
                    <div style={{ color: "#aaa", fontSize: 18 }}>›</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECTION DETAIL */}
        {view === "section-detail" && sec && (
          <div className="fade-in">
            <button onClick={() => setView("section")} style={{
              background: "none", border: "none", cursor: "pointer",
              color: "#1A936F", fontFamily: "inherit", fontSize: 13,
              marginBottom: 20, padding: 0, display: "flex", alignItems: "center", gap: 6,
            }}>
              ‹ Back to Sections
            </button>
            <div style={{
              background: "#fff",
              borderRadius: 12,
              padding: "24px 24px 16px",
              marginBottom: 20,
              borderLeft: `6px solid ${sec.color}`,
              boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{sec.icon}</div>
              <div style={{ fontSize: 11, color: sec.color, fontWeight: 700, letterSpacing: 2, marginBottom: 4 }}>
                SECTION {activeSection}
              </div>
              <h2 style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: 22, fontWeight: 700, color: "#1A1A2E", marginBottom: 4,
              }}>
                {sec.name}
              </h2>
              <p style={{ color: "#888", fontSize: 13 }}>{sectionItems.length} DPR entries in this section</p>
            </div>
            <ItemList items={sectionItems} onSelect={openItem} />
          </div>
        )}

        {/* ITEM DETAIL */}
        {view === "detail" && selectedItem && (
          <div className="fade-in">
            <button onClick={() => setView(activeSection ? "section-detail" : "grid")} style={{
              background: "none", border: "none", cursor: "pointer",
              color: "#1A936F", fontFamily: "inherit", fontSize: 13,
              marginBottom: 20, padding: 0, display: "flex", alignItems: "center", gap: 6,
            }}>
              ‹ Back
            </button>
            <div style={{
              background: "#fff",
              borderRadius: 14,
              padding: "32px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
              borderTop: `4px solid ${SECTIONS[selectedItem.section]?.color || "#1A936F"}`,
            }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{
                  display: "inline-block",
                  background: "#1A1A2E",
                  color: "#FFE066",
                  fontWeight: 700,
                  fontSize: 20,
                  padding: "8px 20px",
                  borderRadius: 8,
                  letterSpacing: 2,
                  marginBottom: 16,
                }}>
                  {selectedItem.grid}
                </div>
                <h1 style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: 24, fontWeight: 700, color: "#1A1A2E",
                  lineHeight: 1.3, marginBottom: 12,
                }}>
                  {selectedItem.title}
                </h1>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    background: SECTIONS[selectedItem.section]?.color + "22",
                    color: SECTIONS[selectedItem.section]?.color,
                    fontSize: 12, fontWeight: 700, padding: "4px 12px",
                    borderRadius: 20, letterSpacing: 1,
                  }}>
                    {SECTIONS[selectedItem.section]?.icon} {SECTIONS[selectedItem.section]?.name}
                  </span>
                  <span style={{ color: "#aaa", fontSize: 12 }}>Section {selectedItem.section}</span>
                </div>
              </div>

              <div style={{
                background: "#F5F4F0",
                borderRadius: 10,
                padding: "20px 24px",
              }}>
                <div style={{ fontSize: 11, color: "#888", letterSpacing: 2, marginBottom: 12, fontWeight: 600 }}>
                  DPR DETAILS
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    {[
                      ["Grid Number", selectedItem.grid],
                      ["Title", selectedItem.title],
                      ["Section Code", selectedItem.section],
                      ["Section Name", SECTIONS[selectedItem.section]?.name],
                      ["Revision", selectedItem.grid.split(" ")[1]],
                    ].map(([label, val]) => (
                      <tr key={label} style={{ borderBottom: "1px solid #E0DDD6" }}>
                        <td style={{ padding: "10px 0", color: "#888", fontSize: 13, width: 140, fontWeight: 600 }}>
                          {label}
                        </td>
                        <td style={{ padding: "10px 0", color: "#1A1A2E", fontSize: 13, fontWeight: 500 }}>
                          {val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: 24, padding: "16px 20px", background: "#FFF9E6", borderRadius: 8, border: "1px solid #FFE066" }}>
                <div style={{ fontSize: 12, color: "#999", marginBottom: 4, fontWeight: 600, letterSpacing: 1 }}>
                  📄 PDF REFERENCE
                </div>
                <div style={{ fontSize: 13, color: "#666" }}>
                  Refer to <strong>DPR_BOOK-14_03_2026.pdf</strong> for full procedure details, diagrams, and visual instructions for <strong>{selectedItem.grid}</strong>.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ItemList({ items, query = "", onSelect, showSection = false }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((item) => {
        const sec = SECTIONS[item.section];
        return (
          <div
            key={item.grid}
            onClick={() => onSelect(item)}
            className="item-row card-hover"
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              cursor: "pointer",
            }}
          >
            <div style={{
              minWidth: 90,
              fontWeight: 700,
              fontSize: 13,
              color: "#1A1A2E",
              letterSpacing: 1,
              fontFamily: "inherit",
            }}>
              {highlight(item.grid, query)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: 14, fontWeight: 500, color: "#333",
              }}>
                {highlight(item.title, query)}
              </div>
              {showSection && sec && (
                <div style={{ fontSize: 11, color: sec.color, marginTop: 2, fontWeight: 600, letterSpacing: 1 }}>
                  {sec.icon} {sec.name}
                </div>
              )}
            </div>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              background: (sec?.color || "#ccc") + "22",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, flexShrink: 0,
            }}>
              {sec?.icon || "📄"}
            </div>
          </div>
        );
      })}
    </div>
  );
}
