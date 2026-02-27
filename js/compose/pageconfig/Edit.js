/**
 * Created by nan on 2019/6/11.
 */
console.log('ok');
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExField',
    'CGP.compose.pageconfig.model.PageConfigModel'
]);
Ext.onReady(function () {
    var recordId = JSGetQueryString('id');
    var type = JSGetQueryString('type');
    var controller = Ext.create('CGP.compose.pageconfig.controller.Controller');
    var tab = Ext.create('Ext.tab.Panel', {
        createOrEdit: recordId ? 'edit' : 'create',
        recordId: recordId,
        recordData: null,
        setValue: function (data) {
            var tab = this;
            for (var i = 0; i < tab.items.items.length; i++) {
                var item = tab.items.items[i];
                item.setValue(data);
            }
            var tbar = tab.getDockedItems('toolbar[dock="top"]')[0];
            var copyBtn = tbar.getComponent('btnCopy');
            var btnReset = tbar.getComponent('btnReset');
            copyBtn.setDisabled(false);
            btnReset.setDisabled(false);
        },
        tbar: [
            {
                itemId: 'btnSave',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    var isValid = true;
                    for (var i = 0; i < tab.items.items.length; i++) {
                        var item = tab.items.items[i];
                        if (item.isValid()) {

                        } else {
                            tab.setActiveTab(item);
                            isValid = false;
                            break;
                        }
                        console.log(item.getValue());
                    }
                    if (isValid) {
                        controller.savePageConfig(tab);
                    }
                }
            },
            {
                itemId: 'btnCopy',
                text: i18n.getKey('copy'),
                disabled: true,
                iconCls: 'icon_copy',
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    controller.copyPageConfig(tab, btn);
                }
            }, {

                itemId: 'btnReset',
                text: i18n.getKey('reset'),
                iconCls: 'icon_reset',
                disabled: true,
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    tab.setValue(tab.recordData);
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('reset') + i18n.getKey('success'));
                }
            }, /*{
                itemId: 'checkJsonData',
                text: i18n.getKey('直接配置Json数据'),
                iconCls: 'icon_edit',
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;

                    controller.showJsonData(tab);
                }

            }*/]
    });
    var initTab = function (tab, record) {
        var baseInfoForm = Ext.create('CGP.compose.pageconfig.view.BaseInfoForm', {
            type: type
        });
        tab.add([baseInfoForm]);
        if (record) {
            tab.setValue(record.getData());
        }
    }
    if (recordId) {
        CGP.compose.pageconfig.model.PageConfigModel.load(recordId, {
            scope: this,
            failure: function (record, operation) {
            },
            success: function (record, operation) {
                console.log(record);
                tab.recordData = record.getData();
                initTab(tab, record);
            },
            callback: function (record, operation) {
            }
        })
    } else {
        initTab(tab);
    }
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    page.add(tab);
});
