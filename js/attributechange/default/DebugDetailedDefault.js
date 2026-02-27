/**
 * @author xiu
 * @date 2023/12/1
 */
Ext.define('CGP.attributechange.default.DebugDetailedDefault', {
    config: {
        productId: JSGetQueryString('productId'),
        attributeId: JSGetQueryString('attributeId'),
        versionedAttributeId: JSGetQueryString('versionedAttributeId'),
    },
    test: {
        productId: 56980882,
        attributeId: 9120814,
        versionedAttributeId: 56980883,
    }
})