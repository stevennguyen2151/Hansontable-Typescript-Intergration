import React, { useEffect, useRef } from 'react';
import Handsontable from 'handsontable';
import { dataLikeScreenshot } from './constants';
import { HyperFormula } from 'hyperformula';

const countryListSheet: any[][] = [
  ['IND', 'INDIA'],
  ['PAS', 'PAKISTAN'],
];

const HandsOnTableComponent: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hotRef = useRef<Handsontable | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const hf = HyperFormula.buildEmpty({
      licenseKey: 'internal-use-in-handsontable',
    });

    let mainSheetId: number;

    const existingId = hf.getSheetId('Main Sheet');
    if (typeof existingId === 'number') {
      mainSheetId = existingId;
    } else {
      hf.addSheet('Main Sheet');
    }

    let id = hf.getSheetId('CountryList');
    if (typeof id !== 'number') {
      hf.addSheet('CountryList');
    }
    id = hf.getSheetId('CountryList') || 0;
    hf.setSheetContent(id, countryListSheet);

    const instance = new Handsontable(containerRef.current, {
      data: dataLikeScreenshot,
      height: 450,
      rowHeaders: true,
      colHeaders: (col) => {
        const base = Handsontable.helper.spreadsheetColumnLabel(col);
        switch (col) {
          case 0:
            return `${base} - Name`;
          case 1:
            return `${base} - Unit Cost`;
          case 2:
            return `${base} - Qty`;
          case 3:
            return `${base} - Total Cost`;
          case 4:
            return `${base} - Country Code`;
          case 5:
            return `${base} - Country Name`;
          default:
            return base;
        }
      },
      colWidths: [222, 130, 120, 100, 130, 160],
      filters: true,
      dropdownMenu: true,
      contextMenu: true,
      multiColumnSorting: true,
      manualRowMove: true,
      autoWrapRow: true,
      navigableHeaders: true,
      licenseKey: 'non-commercial-and-evaluation',

      columns: [
        { data: 0 }, // Name
        { data: 1, type: 'numeric' },
        { data: 2, type: 'numeric' },
        {
          data: 3,
          type: 'numeric',
          readOnly: true,
        },
        { data: 4 },
        { data: 5 },
      ],

      formulas: {
        engine: hf,
      },

      afterInit: function (this: Handsontable) {
        fillFormulasForAllRows(this);
      },

      afterCreateRow: function (
        this: Handsontable,
        index: number,
        amount: number
      ) {
        fillFormulasForRange(this, index, index + amount - 1);
      },
    });

    hotRef.current = instance;

    return () => {
      hotRef.current?.destroy();
      hotRef.current = null;
      hf.destroy();
    };
  }, []);

  return <div ref={containerRef} />;
};

function fillFormulasForAllRows(hot: Handsontable) {
  const totalRows = hot.countRows();
  if (totalRows > 0) {
    fillFormulasForRange(hot, 0, totalRows - 1);
  }
}

function fillFormulasForRange(hot: Handsontable, r0: number, r1: number) {
  const formulas: any = hot.getPlugin('formulas');
  const hf = formulas.engine;
  const sid: number = formulas.sheetId;

  console.log('All sheet names:', hf.getSheetNames());

  for (let r = r0; r <= r1; r++) {
    const a1 = r + 1; // 1-based cho A1 notation

    hot.setDataAtCell(r, 3, `=B${a1}+C${a1}`);

    //hot.setDataAtCell(0, 5, "=SUM('CountryList'!B3)");
    //hot.setDataAtCell(r, 5, `=VLOOKUP(E${a1}, 'CountryList'!A2:B9, 2, FALSE)`);

    hot.setDataAtCell(r, 5, `=VLOOKUP(E${a1}, \'CountryList\'!A$1:B$2, 2, 0)`);
  }
}

export default HandsOnTableComponent;
