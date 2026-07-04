export interface IExportador<T> {
  exportar(items: T[]): string;
}
