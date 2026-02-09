import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import { PeriodStats } from '@/types';

export const exportService = {
  async exportToCSV(
    period: string,
    year: number | undefined,
    stats: PeriodStats,
    categoryData: Record<string, number>
  ): Promise<void> {
    try {
      const timestamp = new Date().toISOString().split('T')[0];
      const periodText = year ? `${period}_${year}` : period;
      const filename = `relatorio_${periodText}_${timestamp}.csv`;
      
      let csv = 'Categoria,Valor,Percentual\n';
      
      Object.entries(categoryData)
        .sort((a, b) => b[1] - a[1])
        .forEach(([category, amount]) => {
          const percentage = stats.total > 0 ? (amount / stats.total) * 100 : 0;
          csv += `"${category}","R$ ${amount.toFixed(2)}","${percentage.toFixed(1)}%"\n`;
        });
      
      csv += `\nTotal de Gastos,"R$ ${stats.total.toFixed(2)}"\n`;
      if (stats.balance !== undefined) {
        csv += `Saldo do Período,"R$ ${stats.balance.toFixed(2)}"\n`;
        csv += `Saldo Restante,"R$ ${(stats.remaining || 0).toFixed(2)}"\n`;
      }
      csv += `Quantidade de Transações,${stats.count}\n`;
      
      const fileUri = `${FileSystem.documentDirectory}${filename}`;
      await FileSystem.writeAsStringAsync(fileUri, csv, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      
      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Exportar Relatório CSV',
      });
    } catch (error) {
      console.error('Error exporting CSV:', error);
      throw new Error('Erro ao exportar CSV');
    }
  },

  async exportToPDF(
    period: string,
    year: number | undefined,
    stats: PeriodStats,
    categoryData: Record<string, number>
  ): Promise<void> {
    try {
      const timestamp = new Date().toLocaleDateString('pt-BR');
      const periodText = year ? `${period} de ${year}` : period;
      
      const categories = Object.entries(categoryData)
        .sort((a, b) => b[1] - a[1])
        .map(([category, amount]) => {
          const percentage = stats.total > 0 ? (amount / stats.total) * 100 : 0;
          return `
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #1E293B;">${category}</td>
              <td style="padding: 12px; border-bottom: 1px solid #1E293B; text-align: right;">R$ ${amount.toFixed(2)}</td>
              <td style="padding: 12px; border-bottom: 1px solid #1E293B; text-align: right;">${percentage.toFixed(1)}%</td>
            </tr>
          `;
        })
        .join('');
      
      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                padding: 40px;
                background: #000;
                color: #FFF;
              }
              .header {
                text-align: center;
                margin-bottom: 40px;
                border-bottom: 3px solid #2563EB;
                padding-bottom: 20px;
              }
              .header h1 {
                color: #2563EB;
                margin: 0 0 10px 0;
              }
              .header p {
                color: #94A3B8;
                margin: 5px 0;
              }
              .summary {
                background: #0A0E1A;
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 30px;
              }
              .summary-item {
                display: flex;
                justify-content: space-between;
                padding: 10px 0;
                border-bottom: 1px solid #1E293B;
              }
              .summary-item:last-child {
                border-bottom: none;
              }
              .summary-label {
                color: #94A3B8;
              }
              .summary-value {
                color: #3B82F6;
                font-weight: bold;
              }
              table {
                width: 100%;
                border-collapse: collapse;
                background: #0A0E1A;
                border-radius: 12px;
                overflow: hidden;
              }
              th {
                background: #2563EB;
                padding: 15px;
                text-align: left;
                font-weight: bold;
              }
              th:nth-child(2), th:nth-child(3) {
                text-align: right;
              }
              .footer {
                margin-top: 40px;
                text-align: center;
                color: #94A3B8;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Relatório Financeiro</h1>
              <p>Período: ${periodText}</p>
              <p>Gerado em: ${timestamp}</p>
            </div>
            
            <div class="summary">
              <div class="summary-item">
                <span class="summary-label">Total de Gastos:</span>
                <span class="summary-value">R$ ${stats.total.toFixed(2)}</span>
              </div>
              ${stats.balance !== undefined ? `
              <div class="summary-item">
                <span class="summary-label">Saldo do Período:</span>
                <span class="summary-value">R$ ${stats.balance.toFixed(2)}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Saldo Restante:</span>
                <span class="summary-value">R$ ${(stats.remaining || 0).toFixed(2)}</span>
              </div>
              ` : ''}
              <div class="summary-item">
                <span class="summary-label">Transações:</span>
                <span class="summary-value">${stats.count}</span>
              </div>
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Valor</th>
                  <th>Percentual</th>
                </tr>
              </thead>
              <tbody>
                ${categories}
              </tbody>
            </table>
            
            <div class="footer">
              <p>Este relatório foi gerado automaticamente pelo app Controle Financeiro</p>
            </div>
          </body>
        </html>
      `;
      
      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Exportar Relatório PDF',
      });
    } catch (error) {
      console.error('Error exporting PDF:', error);
      throw new Error('Erro ao exportar PDF');
    }
  },
};
