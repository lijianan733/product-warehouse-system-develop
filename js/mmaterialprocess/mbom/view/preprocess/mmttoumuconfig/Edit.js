/**
 * Created by nan on 2020/8/12.
 */
/**
 * Created by nan on 2020/2/27.
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExComponentColumn',
    'CGP.common.valueExV3.ValueExField',
    'CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.model.MMTToUMUConfigModel',
    'CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.store.MMTToUMUConfigStore'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var mmtId = JSGetQueryString('MMTId');
    var recordId = JSGetQueryString('id');
    var tab = Ext.create('Ext.tab.Panel', {
        header: false,
        createOrEdit: 'create',
        recordId: null,
        /**
         * @param data
         */
        setValue: function (data) {
            var me = this;
            me.createOrEdit = 'edit';
            me.recordId = data._id;

            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                item.setValue(data);
            }
        },
        /**
         * 在保存前校验所有tab下的panel
         */
        validTab: function () {
            var me = this;
            var isValid = true;
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (!item.isValid()) {//校验不通过
                    isValid = false;
                    me.setActiveTab(item);
                    return isValid;
                } else if (item.itemId == 'baseInfoForm') {//baseInfoForm校验通过了，不管其他两个页面是否已经渲染，设置其他两个页面的mmtId
                    var contextVariablesGrid = me.getComponent('contextVariablesGrid');
                    var mappingGrid = me.getComponent('mappingGrid');
                    var mmtId = item.getComponent('mmt').getValue();
                    mappingGrid.mmtId = mmtId;
                    contextVariablesGrid.mmtId = mmtId;
                }
            }
            return isValid;
        },
        /**
         * 获取所有tab中的值
         */
        getTabValue: function () {
            var me = this;
            var result = {};
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                result = Ext.Object.merge(result, item.getValue());
            }
            return result;
        },
        tbar: [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                disabled: isReadOnly,
                text: i18n.getKey('save'),
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.controller.Controller');
                    controller.saveValue(tab);
                }
            }
        ]
    });
    var form = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.BaseInfoForm', {
        mmtId: mmtId,
        isReadOnly: isReadOnly,
    });
    var mappingGrid = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.MappingGrid', {
        mmtId: mmtId,
        isReadOnly: isReadOnly,
    });
    var contextVariablesGrid = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.ContextVariablesGrid', {
        mmtId: mmtId,
        isReadOnly: isReadOnly,
    });
    tab.add([form, mappingGrid, contextVariablesGrid]);
    tab.setActiveTab(0);
    page.add(tab);
    
    if(recordId){
        CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.model.MMTToUMUConfigModel.load(recordId, {
            scope: this,
            failure: function (record, operation) {
            },
            success: function (record, operation) {
                if (record) {
                    tab.setValue(record.getData());
                }
            },
            callback: function (record, operation) {
            }
        })
    }

    /*
        Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.store.MMTToUMUConfigStore', {
            autoLoad: true,
            params: {
                filter: Ext.JSON.encode([{
                    name: 'mmt',
                    type: 'string',
                    value: mmtId
                }])
            },
            listeners: {
                load: function (store, records, successful) {
                    if (successful) {
                        var record = records[0];
                        if (record) {
                            tab.setValue(record.getData());
                        }
                    }
                }
            }
        })
    */

})
