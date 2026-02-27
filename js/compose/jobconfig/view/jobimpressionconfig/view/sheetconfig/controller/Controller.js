Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller", {

    mixins: [],
    requires: [],


    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },

    composingElStore: function (jobConfigId) {
        var url = composingPath + 'api/jobConfigs/' + JSGetQueryString('jobConfigId') + '/pagesAndSignatureTypeConfigs';
        var method = "GET";

        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            //jsonData : jsonData,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementsLocal', {
                        storeId: 'composingElStore',
                        data: resp.data
                    })
                } else {
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
            }
        });
    },

    /*
    * for gridfield
    * */
    PlaceHolderWind: function (grid, record, localTemplate, index) {
        var isEdit = !Ext.isEmpty(record);
        var currentOrder = 1;
        grid.store.proxy.data.forEach(function (item) {
            var sortOrder = item['sortOrder'];
            if (sortOrder >= currentOrder) {
                currentOrder = sortOrder + 1;
            }
        });
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowPlaceHolder",
            title: i18n.getKey('edit') + i18n.getKey('placeholder'),
            modal: true,
            width: 650,
            height: 350,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PlaceHolderConfig', {
                    itemId: 'placeHolderForm',
                    currentOrder: currentOrder,
                    localTemplate: localTemplate,
                    data: !Ext.isEmpty(record) ? record.data : null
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
                        if (formComp.isValid()) {
                            var data = formComp.getValue(), repelIds = [], elIds = [];
                            var sortOrder = data.sortOrder, isExist = false;
                            var curIndex = 0;
                            if (Ext.isEmpty(grid.store.proxy.data)) {
                                grid.store.proxy.data = [];
                            }
                            //判断grid中是否已存在当前sortOrder
                            for (var i = 0; i < grid.store.proxy.data.length; i++) {
                                var el = grid.store.proxy.data[i];
                                if (record?.data?.uniqueId != el.uniqueId) {
                                    if (sortOrder == el.sortOrder) {
                                        isExist = true;
                                        Ext.Msg.alert(i18n.getKey('info'), 'sortOrder:' + sortOrder + i18n.getKey('exist'));
                                        return false;
                                    }
                                    if (data._id && data._id == el._id) {
                                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('exist') + ' elementId:' + data._id);
                                        return false;
                                    }
                                } else if (record?.data?.uniqueId == el.uniqueId) {
                                    curIndex = i;
                                }
                            }
                            if (isExist) {//sortOrder已存在停止执行
                                return false;
                            }
                            if (isEdit) {//Gridfield操作本地data
                                // for(key in data){
                                //     record.set(key,data[key]);
                                // }
                                Ext.Array.splice(grid.store.proxy.data, curIndex, 1, data);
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
    /**
     * 批量添加占位符窗口
     * @param grid
     * @constructor
     */
    BatchWind: function (grid) {
        var me = this;
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowBatch",
            title: i18n.getKey('batch') + i18n.getKey('add'),
            modal: true,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.BatchPlaceHolder', {
                    itemId: 'batchPlaceHolder',
                    placeHolderGrid: grid
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('batchPlaceHolder');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            me.getPlaceHolders(data, grid, wind);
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

    batchAddWind: function (parentPanel) {
        var me = this;
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowBatch",
            title: i18n.getKey('batch') + i18n.getKey('add'),
            modal: true,
            bodyPadding: 10,
            width: 580,
            height: 500,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.BatchPlaceHolder', {
                    itemId: 'batchPlaceHolder'
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('batchPlaceHolder');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            me.batchPlaceHolders(data, parentPanel);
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

    batchPlaceHolders: function (data, parentPanel) {
        var method = 'POST', me = this;
        var url = composingPath + 'api/placeHolderConfigs';

        Ext.Ajax.request({
            url: url,
            method: method,
//            headers: {
//                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
//            },
            jsonData: data,
            success: function (response) {
                var resp = Ext.JSON.decode(response.responseText);
                if (response.status == 200) {
                    parentPanel.removeAll(true);
                    Ext.Array.each(resp, function (item, index) {
                        parentPanel.add(Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DiyFieldSet', {
                            itemId: 'placeHolder' + (index + 1), title: 'placeHolder' + (index + 1),
                            collapsed: true,
                            data: item,
                            contentClass: 'PlaceHolderConfig'
                        }));
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.error);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.error);
            }
        });
    },

    getPlaceHolders: function (data, grid, wind) {
        var method = 'POST';
        var url = composingPath + 'api/placeHolderConfigs';

        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    //grid.store.loadData(resp.data);
                    var repIds = [], arrIds = [], repelIds = [], elIds = [], maxSortOrder = 0, maxContentSortOrder = 0;
                    var gridData = grid.store.proxy.data;
                    if (Ext.isEmpty(gridData)) {
                        gridData = [];
                    } else {//获取最大的sortOrder
                        gridData.sort(function (a, b) {
                            return a.sortOrder - b.sortOrder;
                        })
                        var contentSortOrderArr = [], sortOrderArr = [];
                        gridData.forEach(function (item) {
                            sortOrderArr.push(item.sortOrder);
                            contentSortOrderArr.push(item.contentSortOrder);
                            arrIds.push(item._id);
                        });
                        maxSortOrder = Math.max.apply(null, sortOrderArr);
                        maxContentSortOrder = Math.max.apply(null, contentSortOrderArr);
                    }
                    var palceHolders = resp.data.map(function (item) {
                        item['clazz'] = 'com.qpp.impression.domain.sheet.PlaceHolderConfig';
                        if (item._id && arrIds.includes(item._id))//检测是否有重复元素id
                            repIds.push(item._id);
                        arrIds.push(item._id);
                        item['sortOrder'] = item['sortOrder'] + maxSortOrder;
                        item['contentSortOrder'] = item['contentSortOrder'] + maxContentSortOrder;
                        item["contentName"] = data.contentName;
                        item["uniqueId"] = JSGetUUID();
                        item["tryRotate"] = data.tryRotate;
                        return item;
                    });
                    if (repIds.length > 0) {
                        Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('repeat') + i18n.getKey('element') + ":" + JSON.stringify(repIds));
                        return false;
                    }

                    grid.store.proxy.data = gridData.concat(palceHolders);
                    // gridData=palceHolders;
                    grid.store.loadPage(1);
                    wind.close();
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), resp.data.message);
                }
            },
            failure: function (response) {
                var resp = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), resp.data.message);
            }
        });

    }
});
