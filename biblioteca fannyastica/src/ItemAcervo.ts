export default abstract class ItemAcervo {
    private codigo: string
    private titulo: string
    private disponivel: boolean = true

    constructor(codigo: string, titulo: string) {
        this.codigo = codigo
        this.titulo = titulo
    }

    getCodigo(): string {
        return this.codigo
    }

    getTitulo(): string {
        return this.titulo
    }

    estaDisponivel(): boolean {
        return this.disponivel
    }

    marcarComoEmprestado(): void {
        this.disponivel = false
    }

    marcarComoDevolvido(): void {
        this.disponivel = true
    }

    abstract prazoEmprestimoDias(): number
}
