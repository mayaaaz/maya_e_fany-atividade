import ItemAcervo from "./ItemAcervo"

export default class Equipamento extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 1
    }
}
