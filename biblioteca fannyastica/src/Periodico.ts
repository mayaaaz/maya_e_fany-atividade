import ItemAcervo from "./ItemAcervo"

export default class Periodico extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 3
    }
}
