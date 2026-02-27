/**
 * @author xiu
 * @date 2023/12/1
 */
Ext.define('CGP.attributechange.default.ChangeListDefault', {
    config: {
        productId: JSGetQueryString('productId'),
        versionedAttributeId: JSGetQueryString('versionedAttributeId'),
    },
    test: {
        productId: 56980882,
        versionedAttributeId: 56980883,
    }
})