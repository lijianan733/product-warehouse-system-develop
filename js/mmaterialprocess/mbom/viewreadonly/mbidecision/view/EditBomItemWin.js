/*Ext.Loader.syncRequire(['Ext.ux.form.GridField',
 'CGP.mmaterialprocess.mbom.model.BomItem',
 'CGP.mmaterialprocess.mbom.override.NodeInterface',
 'CGP.mmaterialprocess.mbom.override.Model',
 'CGP.mmaterialprocess.mbom.model.Material',
 'CGP.mmaterialprocess.mbom.override.TreeStore']);*/
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.EditBomItemWin', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    maximizable: true,
    //maximized: true,
    width: 650,
    height: 550,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey(me.editOrNew) + i18n.getKey("bomItem");
        /*me.bbar = ['->',{
            xtype: 'button',
            text: i18n.getKey('lastStep'),
            iconCls: 'icon_previous_step',
            hidden: Ext.isEmpty(me.selectTypeWin),
            handler: function () {
                me.destroy();
            }
        }, {
            xtype: 'button',
            iconCls: 'icon_cancel',
            text: i18n.getKey('cancel'),
            handler: function () {
                me.close();
                me.selectTypeWin.close();
            }
        }];*/
        me.items = [Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.EditBomItemTab', {
            data: me.data,
            store: me.store,
            editWin: me,
            record: me.record,
            rootVisible: me.rootVisible,
            materialScopeType: me.materialScopeType,
            bomItemType: me.bomItemType,
            oringinRecord: me.oringinRecord,
            treeNode: me.oringinRecord,
            treePanel: me.treePanel,
            selectTypeWin: me.selectTypeWin,
            materialData: me.materialData,
            rootNode: me.rootNode,
            editOrNew: me.editOrNew
        })];

        me.listeners = {
            'afterrender': function (window) {

            },
            close: function () {
                if (me.selectTypeWin) {
                    me.selectTypeWin.close();
                }
            }
        };
        me.callParent(arguments);
        var materialId = JSGetQueryString('materialId') || me.treePanel.materialId;
        var path = me.oringinRecord.getPath().split('/' + materialId + '/')[1];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/mbiDecision?path=' + path,
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    me.oringinRecord = new CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeModel(responseMessage.data);
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        /*    CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeModel.load(me.oringinRecord.getId(), {
                scope: this,
                failure: function (record, operation) {
                },
                success: function (record, operation) {
                    me.oringinRecord = record;
                },
                callback: function (record, operation) {
                }
            })*/

    }
})
;
