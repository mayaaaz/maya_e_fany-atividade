export default class Usuario {
    private matricula: string
    private nome: string
    private bloqueado: boolean = false

    constructor(matricula: string, nome: string) {
        this.matricula = matricula
        this.nome = nome
    }

    getMatricula(): string {
        return this.matricula
    }

    getNome(): string {
        return this.nome
    }

    estaBloqueado(): boolean {
        return this.bloqueado
    }

    setBloqueado(bloqueado: boolean): void {
        this.bloqueado = bloqueado
    }
}
