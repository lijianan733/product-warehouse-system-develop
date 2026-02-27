/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.store.ChangeListStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.attributechange.model.ChangeListModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attrsModifyOperations?productId={productId}&versionedAttributeId={versionedAttributeId}',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config) {
            const {productId, versionedAttributeId} = config
            me.proxy.url = `${adminPath}api/attrsModifyOperations?productId=${productId}&versionedAttributeId=${versionedAttributeId}`;

            if (config.params) {
                me.proxy.extraParams = config.params;
            }
        }
        me.callParent(arguments);
    }
})