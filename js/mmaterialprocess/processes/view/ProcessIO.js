/*Ext.define('CGP.mmaterialprocess.processes.view.ProcessIO', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.processes.store.ProcessIO');
        var controller = Ext.create('CGP.mmaterialprocess.processes.controller.Controller');
        me.gridCfg = {
            editAction: false,
            deleteAction: false,
            store: me.store,
            defaults: {
                tdCls: 'vertical-middle',
                width: 180
            },
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 60,
                    sortable: false,
                    tdCls: 'vertical-middle',
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: i18n.getKey('check') + i18n.getKey('info'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var id = record.getId();
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 180,
                    xtype: 'gridcolumn',
                    itemId: 'name',
                    tdCls: 'vertical-middle',
                    sortable: true,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('material'),
                    dataIndex: 'material',
                    xtype: 'gridcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'material',
                    sortable: false,
                    renderer: function (value, metadata) {
                        return value._id + '<br>'+ value.name+'<br>'+i18n.getKey(value.clazz.split('.').pop());
                    }
                },{
                    text: i18n.getKey('bomitem'),
                    dataIndex: 'bomitem',
                    xtype: 'gridcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'bomitem',
                    sortable: false,
                    renderer: function (value, metadata) {
                        return value._id + '<br>'+ value.name+'<br>'+i18n.getKey(value.clazz.split('.').pop());
                    }
                },
                {
                    text: i18n.getKey('isVirtual'),
                    dataIndex: 'isVirtual',
                    xtype: 'gridcolumn',
                    width: 180,
                    tdCls: 'vertical-middle',
                    itemId: 'isVirtual',
                    sortable: false,
                    renderer: function (value, metadata) {

                        return i18n.getKey(value);
                    }
                }
            ]
        };
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        var store = me.grid.getStore();
        store.removeAll();
        store.add(me.data);
    }
});*/
Ext.define("CGP.mmaterialprocess.processes.view.ProcessIO", {
    extend: "Ext.grid.Panel",
    viewConfig: {
        enableTextSelection: true
    },
    defaults: {
        width: 150
    },

    initComponent: function () {
        var me = this;

        me.store = Ext.create('CGP.mmaterialprocess.processes.store.ProcessIO');
        var controller = Ext.create('CGP.mmaterialprocess.processes.controller.Controller');
        me.columns = [
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                xtype: 'gridcolumn',
                width: 100,
                tdCls: 'vertical-middle',
                itemId: 'id',
                sortable: true
            },
            {
                text: i18n.getKey('quantity'),
                dataIndex: 'qty',
                width: 180,
                xtype: 'gridcolumn',
                itemId: 'qty',
                tdCls: 'vertical-middle',
                sortable: true,
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('material'),
                dataIndex: 'material',
                xtype: 'componentcolumn',
                width: 180,
                tdCls: 'vertical-middle',
                itemId: 'material',
                sortable: false,
                /*renderer: function (value, metadata) {
                    return value.idReference + '('+i18n.getKey(value.clazz.split('.').pop())+')';
                },*/
                renderer: function (value, metadata) {
                    var name;
                    var code;
                    var result;
                    if (Ext.isEmpty(value.idReference)) {
                        result = i18n.getKey('id') + '：' + value['_id'] + '<br>' + i18n.getKey('name') + '：' + value.name + '<br>'
                            + '虚拟物料';
                        metadata.tdAttr = 'data-qtip="' + result + '"';
                        return result;
                    } else {
                        Ext.Ajax.request({
                            url: mBomApiPath + 'api/eds/materialDTOs/' + value.idReference,
                            method: 'GET',
                            async: false,
                            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                            success: function (rep) {
                                var response = Ext.JSON.decode(rep.responseText);
                                if (response.success) {
                                    var data = response.data;
                                    var newData = {};
                                    newData = data.material;
                                    newData.categories = data.categories;
                                    data = newData;
                                    name = data.name;
                                    if (Ext.isEmpty(name)) {
                                        name = '';
                                    }
                                    code = Ext.isEmpty(code) ? '' : data.code;
                                } else {
                                    Ext.Msg.alert('提示', '获取物料数据失败！' + response.data.message);
                                }
                            },
                            failure: function (resp) {
                                var response = Ext.JSON.decode(resp.responseText);
                                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                            }
                        });
                        result = i18n.getKey('id') + '：' + '(' + value['idReference'] + ')' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                            + i18n.getKey('code') + '：' + code;
                        metadata.tdAttr = 'data-qtip="' + result + '"';
                        return {
                            xtype: 'displayfield',
                            value: i18n.getKey('id') + '：' + '<a href="#" id="click-material">' + '(' + value['idReference'] + ')' + '</a>' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                                + i18n.getKey('code') + '：' + code,
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById('click-material');
                                    clickElement.addEventListener('click', function () {
                                        JSOpen({
                                            id: 'mbom_material' + '_edit',
                                            url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + value['idReference'] + '&isOnly=true',
                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + value['idReference'] + ')',
                                            refresh: true
                                        });
                                    }, false);

                                }
                            }
                        }
                    }
                }
            }, {
                text: i18n.getKey('bomItem'),
                dataIndex: 'bomItem',
                xtype: 'gridcolumn',
                width: 180,
                tdCls: 'vertical-middle',
                itemId: 'bomitem',
                sortable: false,
                renderer: function (value, metadata) {
                    var name = Ext.isEmpty(value.name) ? '' : value.name;
                    var id = Ext.isEmpty(value._id) ? '' : value._id;
                    return i18n.getKey('id') + '：' + id + '<br>' + i18n.getKey('name') + '：' + name + '<br>' + i18n.getKey('type') + '：' + i18n.getKey(value.clazz.split('.').pop());
                }
            },
            {
                text: i18n.getKey('isVirtual'),
                dataIndex: 'isVirtual',
                xtype: 'gridcolumn',
                width: 180,
                tdCls: 'vertical-middle',
                itemId: 'isVirtual',
                sortable: false,
                renderer: function (value, metadata) {

                    return i18n.getKey(value);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
    },
    refreshData: function (data) {
        var me = this;
        var store = me.getStore();
        store.removeAll();
        if (!Ext.isEmpty(me.data)) {
            store.add(me.data);
        }
    }

});
