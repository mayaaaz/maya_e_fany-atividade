import Usuario from "./Usuario"
import ItemAcervo from "./ItemAcervo"

export default class Emprestimo {
    private usuario: Usuario
    private item: ItemAcervo
    private dataEmprestimo: Date = new Date()
    private dataPrevista: Date = new Date()
    private ativo: boolean = true

    constructor(usuario: Usuario, item: ItemAcervo) {
        this.usuario = usuario
        this.item = item
        this.dataPrevista.setDate(this.dataEmprestimo.getDate() + item.prazoEmprestimoDias())
    }

    getUsuario(): Usuario {
        return this.usuario
    }

    getItem(): ItemAcervo {
        return this.item
    }

    getDataPrevista(): Date {
        return this.dataPrevista
    }

    estaAtivo(): boolean {
        return this.ativo
    }

    encerrar(): void {
        this.ativo = false
    }
}
