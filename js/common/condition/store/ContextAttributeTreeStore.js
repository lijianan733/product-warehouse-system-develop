/**
 * @Description:
 * @author nan
 * @date 2024/11/28
 */
Ext.Loader.syncRequire([
    'CGP.productattributemappingv2.model.TreeModel'
])
Ext.define('CGP.common.condition.store.ContextAttributeTreeStore', {
    extend: 'Ext.data.TreeStore',
    model: 'CGP.common.condition.model.ContentAttributeModel',
    proxy: {
        type: 'memory',
        reader: {
            idProperty: 'dataPath'
        }
    },
});