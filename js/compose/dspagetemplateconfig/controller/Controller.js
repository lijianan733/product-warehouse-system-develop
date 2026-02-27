/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.dspagetemplateconfig.controller.Controller", {
    /*
    *
    * */
    addPageTemplateConfigWin: function (items, editTab, mask) {
        var me = this, method = "POST", url;
        Ext.Array.each(items, function (item) {
            var jsonData;
            if (!Ext.isEmpty(item) && typeof item === 'string') {
                try {
                    jsonData = JSON.parse(item);
                } catch (e) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('illlegal json'));
                    mask.hide();// error in the above string (in this case, yes)!
                    return;
                }
            } else {
                jsonData = item;
            }
//		object.promotionId = 1;
            url = adminPath + 'api/dynamicsize/pagetemplates';
            if (editTab.createOrEdit == 'edit' && jsonData._id) {
                method = "PUT";
                url = url + "/" + jsonData._id;
            }

            Ext.Ajax.request({
                url: url,
                method: method,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: jsonData,
                success: function (response, options) {
                    var resp = Ext.JSON.decode(response.responseText);
                    if (resp.success) {
                        mask.hide();
                        editTab.createOrEdit = 'edit';
                        editTab.editModel.data = resp.data;
                        var topEditTab = top.Ext.getCmp('tabs').getComponent('compose/dspagetemplateconfig_edit');
                        topEditTab.setTitle(i18n.getKey('edit') + i18n.getKey('dspagetemplateconfig') + '(' + resp.data._id + ')');
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveSuccess'), function () {
                        });
                    } else {
                        mask.hide();
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                    }
                },
                failure: function (response, options) {
                    var object = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
                },
                callback: function () {
                    mask.hide();
                }
            });
        });
    },

    editPageTemplateConfig: function (data, store, editOrNew) {
        var me = this;
        Ext.create('CGP.compose.dspagetemplateconfig.edit', {
            store: store,
            data: data,
            controller: me,
            editOrNew: editOrNew
        }).show();
    },
    deletePageTemplateConfig: function (pageTemplateConfigId, store) {
        Ext.Msg.confirm('提示', '是否删除？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: adminPath + 'api/dynamicsize/pagetemplates/' + pageTemplateConfigId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        var success = response.success;
                        if (success) {
                            store.load();
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    },

    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false);
        return data;
    },
});