/**
 * @author xiu
 * @date 2023/12/11
 */
Ext.define('CGP.product.view.productcopy.defaults.ProductcopyDefaults', {
    //正式配置
    config: {
        websiteId: 11,
        stepCount: 0, //记录进行到第几步
        name: JSGetQueryString('name'),
        isSku: JSGetQueryString('isSku'),
        bomId: JSGetQueryString('bomId'),
        productId: +JSGetQueryString('productId'),
        versionProductAttributeId: +JSGetQueryString('versionProductAttributeId'),
    },
    //测试配置
    test: {
        stepCount: 0, //记录进行到第几步
        name: 'name',
        isSku: 'false',
        websiteId: 11,
        bomId: 61612634,
        productId: 133829, //55783866
        versionProductAttributeId: 50190639,
    }
})