/**
 * @author xiu
 * @date 2023/12/1
 */
Ext.define('CGP.attributechange.default.AffectListDefault', {
    config: {
        configurableProductId: '',
        productType: 'Configurable',
        id: JSGetQueryString('id'),
        productId: JSGetQueryString('productId'),
        operatorInfo: JSGetQueryString('operatorInfo'),
        affectTargetId: JSGetQueryString('affectTargetId'),
        attributeVersionId: JSGetQueryString('attributeVersionId'),
        attrsModifyOperationsId: JSGetQueryString('attrsModifyOperationsId'),
    },
    test: {
        productType: 'Configurable',
        configurableProductId: JSGetQueryString('configurableProductId'),
        affectTargetId: 56986331,
        productId: 56980882,
        attributeVersionId: 56980883,
        operatorInfo: JSGetQueryString('operatorInfo'),
        id: JSGetQueryString('id'),
        attrsModifyOperationsId: JSGetQueryString('attrsModifyOperationsId') || 55743380,
    }
})