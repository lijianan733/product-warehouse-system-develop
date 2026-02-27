/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.materialmvt.view.EditTab',
    'CGP.materialmvt.config.Config',
    'CGP.materialmvt.model.MaterialMVTModel'
])
Ext.onReady(function () {
    var materialId = JSGetQueryString('materialId');
    var controller = Ext.create('CGP.materialmvt.controller.Controller');
    var _id = JSGetQueryString('id');
    var contextData = JSBuildMaterialContentData(_id, 'attrs', materialId);
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contextData
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'edit_tab',
                itemId: 'editTab',
            }
        ],
        listeners: {
            afterrender: function () {
                var me = this;
                var _id = JSGetQueryString('id');
                if (_id) {
                    CGP.materialmvt.model.MaterialMVTModel.load(_id, {
                        scope: this,
                        failure: function (record, operation) {
                        },
                        success: function (record, operation) {
                            var data = record.getData();
                            var editTab = me.getComponent('editTab');
                            editTab.setValue(data);
                        },
                        callback: function (record, operation) {
                        }
                    })
                }
            }
        }
    })
});
