/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.dssheettemplateconfig.controller.Controller", {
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
            url = adminPath + 'api/dynamicsize/sheettemplates';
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
                        var topEditTab = top.Ext.getCmp('tabs').getComponent('compose/dssheettemplateconfig_edit');
                        topEditTab.setTitle(i18n.getKey('edit') + i18n.getKey('dssheettemplateconfig') + '(' + resp.data._id + ')');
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
    searchGridCombo: function () {
        var queries = [];

        var items = this.ownerCt.items.items;

        var store = this.ownerCt.ownerCt.getStore();

        var params = {};

        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            query.type = 'string';
            queries.push(query);
        }

        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }
        store.loadPage(1);
    },
    clearParams: function () {
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }
        store.proxy.extraParams = null;
    },

    /**
     *placeholder 编辑窗口
     * @param grid
     * @param recorde current recorde
     */
    placeHolderWind: function (grid, recorde) {
        var isEdit = !Ext.isEmpty(recorde);
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowPlaceHolder",
            title: i18n.getKey('edit') + i18n.getKey('placeHolder'),
            modal: true,
            bodyPadding: 10,
            width: 700,
            height: 350,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.dssheettemplateconfig.view.ImpPlaceHolderEdit', {
                    itemId: 'placeHolderForm',
                    data: !Ext.isEmpty(recorde) ? recorde.data : null
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('placeHolderForm');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            if (isEdit) {
                                //var rc = grid.getSelectionModel().getSelected();
                                for (var key in data) {
                                    if (key != '_id') {
                                        //recData[key]=data[key];
                                        recorde.set(key, data[key])
                                    }
                                }
                            } else {
                                grid.store.add(data)
                            }
                            wind.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
    },

    /**
     *placeHolderVariable 编辑窗口
     * @param grid
     * @param recorde current recorde
     */
    placeHolderVariableWind: function (grid, recorde) {
        var isEdit = !Ext.isEmpty(recorde);
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowPlaceHolderVariable",
            title: isEdit ? i18n.getKey('edit') : i18n.getKey('create') + i18n.getKey('placeHolderVariable'),
            modal: true,
            bodyPadding: 10,
            width: 500,
            height: 400,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.dssheettemplateconfig.view.PlaceHolderVariable', {
                    itemId: 'itemForm',
                    data: !Ext.isEmpty(recorde) ? recorde.data : null
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('itemForm');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            if (isEdit) {
                                //var rc = grid.getSelectionModel().getSelected();
                                for (var key in data) {
                                    if (key != '_id') {
                                        //recData[key]=data[key];
                                        recorde.set(key, data[key])
                                    }
                                }
                            } else {
                                grid.store.add(data)
                            }
                            wind.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
    },

    /**
     * @param pageType
     * @param dataSourceId
     * @param grid
     * @param recorde
     * @param index
     * @constructor
     */
    PlaceHolderV2Wind: function (pageType, dataSourceId, grid, recorde, index) {
        var isEdit = !Ext.isEmpty(recorde);
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowPlaceHolder",
            title: i18n.getKey('edit') + i18n.getKey('placeHolder'),
            modal: true,
            bodyPadding: 10,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.dssheettemplateconfig.view.PlaceHolderConfig', {
                    itemId: 'DSplaceHolderForm',
                    dataSourceId: dataSourceId,
                    pageType: pageType,
                    data: !Ext.isEmpty(recorde) ? recorde.data : null
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('DSplaceHolderForm');
                        if (formComp.isValid()) {
                            var data = formComp.getValue()
                            var sortOrder = data.sortOrder, isExist = false;
                            if (Ext.isEmpty(grid.store.proxy.data)) {
                                grid.store.proxy.data = [];
                            }
                            //判断grid中是否已存在当前sortOrder
                            Ext.Array.each(grid.store.proxy.data, function (el, i) {
                                if (index && index != i) {
                                    if (sortOrder == el.sortOrder) {
                                        isExist = true;
                                        Ext.Msg.alert(i18n.getKey('info'), 'sortOrder:' + sortOrder + i18n.getKey('exist'));
                                        return false;
                                    }
                                }
                            })
                            if (isExist) {//sortOrder已存在停止执行
                                return false;
                            }
                            if (isEdit) {//Gridfield操作本地data
                                Ext.Array.splice(grid.store.proxy.data, index, 1, data);
                            } else {
                                grid.store.proxy.data.push(data)
                                //grid.store.add(data)
                            }
                            grid.store.load();
                            wind.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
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
    }
});