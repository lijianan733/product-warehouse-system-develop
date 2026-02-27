Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.ComposingElementSize", {

    mixins: [],
    requires: [],

    /**
     * @param sheetTemplateIds
     * @param grid
     * @param elementType
     * @param recorde
     * @param index
     */
    ComposingElementWind: function (sheetTemplateIds, grid, elementType, recorde, index) {
        var win = Ext.create("Ext.window.Window", {
            itemId: "win" + elementType,
            title: i18n.getKey('elementType'),
            modal: true,
            layout: 'fit',
            defaults: {
                margin: 10
            },
            items: [
                Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.' + elementType, {
                    itemId: elementType,
                    sheetTemplateIds: sheetTemplateIds,
                    data: !Ext.isEmpty(recorde) ? recorde.data : null
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt,
                            formComp = wind.getComponent(elementType);
                        if (formComp.isValid()) {
                            var data = formComp.getValue();
                            if (recorde) {//Gridfield操作本地data
                                Ext.Array.splice(grid.store.proxy.data, index, 1, data);
                            } else {
                                if (Ext.isEmpty(grid.store.proxy.data)) {
                                    grid.store.proxy.data = [];
                                }
                                grid.store.proxy.data.push(data)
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
                }
            ]
        });
        win.show();
    },

    /**
     *
     * @param grid
     * @param record
     */
    expressionComposingWind: function (grid, record) {

    },

    //修改
    editQuery: function (url, jsonData, isEdit) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, successMsg, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        }, true);
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, successMsg) {
        var method = isEdit ? 'PUT' : 'POST';

        JSAjaxRequest(url, method, true, jsonData, successMsg, callFn, true);
    },

    //查询
    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        })
        return data;
    },

    //删除
    deleteQuery: function (url) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data.content || responseText.data);
                }
            }
        }, true)
    },
});