/**
 * Created by nan on 2019/6/12.
 */
Ext.define('CGP.compose.pageconfig.controller.Controller', {
    getConfigValue: function (tab) {
        var result = {};
        for (var i = 0; i < tab.items.items.length; i++) {
            var item = tab.items.items[i];
            result = Ext.Object.merge(result, item.getValue());
        }
        return result;
    },
    /**
     * 保存配置
     * @param tab
     */
    savePageConfig: function (tab) {
        var me = this;
        var createOrEdit = tab.createOrEdit;
        var recordId = tab.recordId;
        var url = composingPath + 'api/pageConfigs';
        var method = createOrEdit == 'edit' ? 'PUT' : 'POST';
        if (createOrEdit == 'edit') {
            url = url + '/' + recordId;
        }
        var jsonData = me.getConfigValue(tab);
        Ext.Ajax.request({
            method: method,
            url: url,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: jsonData,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    tab.recordId = responseMessage.data._id;
                    tab.recordData = responseMessage.data;
                    tab.createOrEdit = 'edit';
                    var tbar = tab.getDockedItems('toolbar[dock="top"]')[0];
                    var copyBtn = tbar.getComponent('btnCopy');
                    var btnReset = tbar.getComponent('btnReset');
                    copyBtn.setDisabled(false);
                    btnReset.setDisabled(false);
                    var pageConfigEditPage = top.Ext.getCmp('tabs').getComponent("pageConfig_edit");
                    if (pageConfigEditPage) {
                        pageConfigEditPage.setTitle(i18n.getKey('edit') + i18n.getKey('pageConfig'));
                    }
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });

    },
    copyPageConfig: function (tab, btn) {
        tab.createOrEdit = 'create';
        tab.recordId = null;
        tab.recordData = null;
        var btnReset = btn.ownerCt.getComponent('btnReset');
        btnReset.setDisabled(true);
        btn.setDisabled(true)
    },
    /**
     * 查看配置的json数据
     */
    showJsonData: function (tab) {
        var me = this;
        var data = null;
        try {
            data = JSON.stringify(me.getConfigValue(tab), null, "\t");
        } catch (e) {

        }
        Ext.apply(Ext.form.VTypes, {
            json: function (value) {//验证方法名
                try {
                    var a = JSON.parse(value);
                    if (Object.prototype.toString.call(a) == '[object Object]' && !Ext.Object.isEmpty(a)) {
                        return true;
                    }
                } catch (e) {
                    return false;
                }

            },
            jsonText: '非法JSON数据'
        });
        var win = Ext.create('Ext.window.Window', {
            layout: 'fit',
            width: 800,
            height: 800,
            modal: true,
            constrain: true,
            title: i18n.getKey('pageConfig'),
            items: [
                {
                    xtype: 'textarea',
                    autoScroll: true,
                    itemId: 'diyConfigValue',
                    value: data,
                    vtype: 'json'
                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var diyConfig = btn.ownerCt.ownerCt.getComponent('diyConfigValue');
                        if (!diyConfig.isValid()) {
                            return;
                        } else {
                            var diyConfigValue = diyConfig.getValue()
                            var createOrEdit = tab.createOrEdit;
                            var recordId = tab.recordId;
                            var url = adminPath + 'api/pageConfigs';
                            var method = createOrEdit == 'edit' ? 'PUT' : 'POST';
                            if (createOrEdit == 'edit') {
                                url = url + '/' + recordId;
                            }
                            var jsonData = diyConfigValue;
                            Ext.Ajax.request({
                                method: method,
                                url: url,
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                jsonData: jsonData,
                                success: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        tab.recordId = responseMessage.data._id;
                                        tab.recordData = responseMessage.data;
                                        tab.createOrEdit = 'edit';
                                        var tbar = tab.getDockedItems('toolbar[dock="top"]')[0];
                                        var copyBtn = tbar.getComponent('btnCopy');
                                        var btnReset = tbar.getComponent('btnReset');
                                        copyBtn.setDisabled(false);
                                        btnReset.setDisabled(false);
                                        var pageConfigEditPage = top.Ext.getCmp('tabs').down("#pageconfig_edit");
                                        pageConfigEditPage.setTitle(i18n.getKey('edit') + i18n.getKey('pageConfig'));
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));

                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });
                        }
                    }
                }
            ]
        });
        win.show();
    },
    /**
     * 添加复制按钮
     * @param p
     */
    addCopyButton: function (p) {
        var grid = p.grid;
        var store = grid.store;
        var button = Ext.widget({
            xtype: 'button',
            text: i18n.getKey('copy') + i18n.getKey('config'),
            iconCls: 'icon_copy',
            handler: function () {
                var selectItems = grid.getSelectionModel().getSelection();
                if (selectItems.length == 0) {
                    Ext.Msg.alert(i18n.getKey('prompt'), '请选中需要复制的配置')
                    return;
                }
                Ext.Msg.confirm(i18n.getKey('prompt'), '是否复制选中的配置', function (conf) {
                    if (conf == 'yes') {

                        var newjobConfigs = [],
                            index = 0;
                        Ext.Array.each(selectItems, function (item) {
                            var requestUrl = composingPath + 'api/pageConfigs/' + item.getId() + '/copy';
                            Ext.Ajax.request({
                                url: requestUrl,
                                method: 'POST',
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                success: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        newjobConfigs.push(Ext.create('CGP.compose.pageconfig.model.PageConfigModel', responseMessage.data));
                                        if (index == selectItems.length - 1) {
                                            var resultData = selectItems.concat(newjobConfigs);
                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('copy') + i18n.getKey('success') + i18n.getKey('show') + i18n.getKey('copyed+copy') + i18n.getKey('data'), function (confirm) {
                                                if (confirm == 'yes')
                                                    store.loadData(resultData, false);
                                            });
                                        }
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });
                        });
                    }
                })
            },
            width: 90
        })
        p.toolbar.add(button);
    },

    //查询
    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        })
        return data;
    },
})
