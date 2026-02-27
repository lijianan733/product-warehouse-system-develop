Ext.syncRequire(['']);
Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller", {
    /**
     * 查看工艺详情
     * @param {Ext.tab.Panel} infoTab 工艺详情TabPanel
     * @param {String} id ID
     */
    showInfo: function (infoTab, id) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/productMaterialsRelationship/' + id,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    infoTab.refreshData(data);
                } else {

                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    deleteRecord: function (id, store) {
        Ext.Msg.confirm('提示', '是否删除该条记录？', callback);

        function callback(result) {
            if (result == 'yes') {
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/productMaterialsRelationship/' + id,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        if (responseMessage.success) {
                            Ext.Msg.alert('提示', '删除成功！');
                            store.load();
                        } else {
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                });
            }
        }

    },
    modifyRecord: function (data, id, method, editPanel) {
        var url = '';
        if (method == 'PUT') {
            url = 'api/eds/productMaterialsRelationship/' + id
        } else if (method == 'POST') {
            url = 'api/eds/productMaterialsRelationship'
        }
        Ext.Ajax.request({
            url: mBomApiPath + url,
            method: method,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            jsonData: data,
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    editPanel.recordId = data._id;
                    var tbar = editPanel.getDockedItems('toolbar[dock="top"]')[0];
                    var saveBtn = tbar.getComponent('saveBtn');
                    if (data && (data.state == 'RELEASE' || data.state == 'DEPRECATED')) {
                        //编辑时，状态为该两项的不能编辑
                        saveBtn.setDisabled(true);
                    }
                    Ext.Msg.alert('提示', '保存成功！');
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    editNode: function (store, record, editOrNew, nodeType) {
        var me = this;
        if (Ext.isEmpty(record)) {
            record = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.FilterNodesModel', {
                id: "",
                type: nodeType
            });
        }
        var win = Ext.create('Ext.window.Window', {
            width: 400,
            height: 200,
            title: i18n.getKey('add'),
            modal: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    padding: '20 20 0 20',
                    items: [
                        {
                            xtype: 'numberfield',
                            fieldLabel: i18n.getKey('编号'),
                            name: 'id',
                            width: 300,
                            hideTrigger: true,
                            allowBlank: false,
                            itemId: 'id'
                        }
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (comp) {
                    var win = this.ownerCt.ownerCt;
                    var id = win.down('form').getComponent('id').getValue();
                    if (win.down('form').isValid()) {
                        record.set('id', id);
                        store.add(record);
                        win.close();
                    }


                }
            }, {
                xtype: 'button',
                iconCls: 'icon_cancel',
                text: i18n.getKey('cancel'),
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }]
        });
        win.show();


    },
    addMmtPathEx: function (store, record, editOrNew, mmtId) {
        var editpathNodes = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.MmtBomTree', {
            mmtId: mmtId,
            itemId: 'editpathNodes',
            recordData: !Ext.isEmpty(record) ? record.data : null
        });
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            //resizable: false,
            width: 900,
            height: 700,
            title: i18n.getKey('edit'),
            layout: 'fit',
            autoScroll: true,
            maximized: true,
            maximizable: true,
            items: [
                editpathNodes
            ],
            bbar: ['->',
                {
                    text: i18n.getKey('confirm'),
                    itemId: 'confirm',
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var editpathNodes = win.getComponent('editpathNodes');
                        var jsonPath = editpathNodes.getComponent('jsonPathEdit');
                        var data = editpathNodes.getValue();
                        console.log(data);
                        if (jsonPath.isValid()) {
                            if (editOrNew == 'modify') {
                                Ext.Object.each(data, function (key, value) {
                                    record.set(key, value);
                                })
                            } else {
                                store.add(data);
                            }
                            win.close();
                        }
                    }
                },
                {
                    text: i18n.getKey('cancel'),
                    itemId: 'cancel',
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    }
});
