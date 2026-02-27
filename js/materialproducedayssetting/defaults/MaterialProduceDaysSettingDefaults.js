/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.defaults.MaterialProduceDaysSettingDefaults', {
    //正式配置
    config: {
        id: JSGetQueryString('_id'),
        materialId: JSGetQueryString('materialId'),
        materialClazz: JSGetQueryString('materialClazz'),
        originData: `"產品：(" +
            args.context.materialDesc['277126402,70045593'].CardMaterial +
            "+双面啤牌油"+"+UNO牌 (方形（56mm x 87mm, R4角））" + "+[" +
            args.context.materialDesc['277126402,70045760'].tuckBox +
            args.context.materialDesc['277126402,70045752'].hookBox +
            args.context.materialDesc['277126402,70045762'].plasticBox +
            "]" +
            args.context.materialDesc['277126402,70045752'].hookprocess +
            args.context.materialDesc['277126402,70045752'].hookboxMaterial +
            args.context.materialDesc['277126402,70045752'].hookfinish +
            args.context.materialDesc['277126402,70045760'].tuckprocess +
            args.context.materialDesc['277126402,70045760'].tuckboxMaterial +
            args.context.materialDesc['277126402,70045760'].tuckfinish +
            args.context.materialDesc['277126402,70045593'].CardQty +`,
        data: `"產品：(" +
            args.context.materialDesc['277126402,70045593'].CardMaterial +
            "+双面啤牌油"+"+UNO牌 (方形（56mm x 87mm, R4角））" + "+[" +
            args.context.materialDesc['277126402,70045752'].hookBox +
            args.context.materialDesc['277126402,70045762'].plasticBox +
            "]" +
            args.context.materialDesc['277126402,70045752'].hookprocess +
            args.context.materialDesc['277126402,70045752'].hookboxMaterial +
            args.context.materialDesc['277126402,70045752'].hookfinish +
            args.context.materialDesc['277126402,70045593'].CardQty +`,
    },
    //测试配置
    test: {
        id: 12345
    }
})