/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.dsdatasource.controller.Controller", {
    /**
     * 在dsdatasource中从dataSourceId直接点击查看dataSource
     * @param {String} dsId
     */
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
            }
            else {
                jsonData = item;
            }
            url = adminPath + 'api/dynamicsize/datasources';
            if (editTab.createOrEdit=='edit'&& jsonData._id) {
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
                        editTab.createOrEdit='edit';
                        editTab.editModel.data=resp.data;
                        var topEditTab = top.Ext.getCmp('tabs').getComponent('compose/dsdatasource_edit');
                        topEditTab.setTitle(i18n.getKey('edit') + i18n.getKey('dsdatasource')+'('+resp.data._id+')');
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

    /**
     * selector窗口
     * @param {object} grid
     * @param {object} recorde
     */
    selectorWind: function (grid, recorde) {
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowSelector",
            title: Ext.isEmpty(recorde) ? i18n.getKey('create') : i18n.getKey('edit') + i18n.getKey('selector'),
            modal: true,
            bodyPadding: 10,
            width: 700,
            height: 350,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.dsdatasource.view.SelectorForm', {
                    itemId: 'selectorForm',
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
                        var formComp = wind.getComponent('selectorForm');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            if (!Ext.isEmpty(recorde)) {
                                for (var key in data) {
                                    if (key != '_id') {
                                        recorde.set(key, data[key])
                                    }
                                }
                            }
                            else {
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
     *查看selector列表窗口
     */
    windSelectorGrid: function (data) {
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowSelector",
            title: i18n.getKey('check') + i18n.getKey('selector'),
            modal: true,
            bodyPadding: 10,
            width: 800,
            layout: 'fit',
            items: [
                Ext.create('Ext.grid.Panel', {
                    itemId: 'selectorGrid',
                    store: Ext.create("CGP.compose.dsdatasource.store.Selector", {data: data}),
                    height: 400,
                    width: '100%',
                    columns: [
                        {xtype: 'rownumberer'},

                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('key'),
                            dataIndex: 'key',
                            width: 100
                        },
                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('selector'),
                            dataIndex: 'selector',
                            width: 95
                        },
                        {
                            xtype: 'componentcolumn',
                            text: i18n.getKey('urlTemplateId'),
                            dataIndex: 'urlTemplateId',
                            width: 95,
                            align: 'right',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="查看urlTemplate"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#" id="click-selectors" style="color: blue">'+ value +'</a>',
                                    listeners:{
                                        render: function (display) {
                                            var clickElement = document.getElementById('click-selectors');
                                            clickElement.addEventListener('click', function () {
                                                JSOpen({
                                                    id: 'dsurltemplate',
                                                    url: path + 'partials/compose/dsurltemplate/main.html?id='+value,
                                                    title: i18n.getKey('dsurltemplate'),
                                                    refresh: true
                                                });
                                            });
                                        }
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('attr'),
                            dataIndex: 'attr',
                            width: 95
                        },

                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('converter'),
                            dataIndex: 'converter',
                            width: 95
                        },
                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('svgWidthOffset'),
                            dataIndex: 'svgWidthOffset',
                            width: 95
                        },
                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('svgHeightOffset'),
                            dataIndex: 'svgHeightOffset',
                            width: 95,
                            editor: {

                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            text: i18n.getKey('strokWidth'),
                            dataIndex: 'strokWidth',
                            width: 95,
                            flex:1
                        }
                    ]
                })
            ]
        });
        win.show();
    }
});