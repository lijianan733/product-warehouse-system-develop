Ext.define("CGP.mmaterialprocess.mbomrttype.view.information.attribute.RtAttributeDef", {
    extend: "Ext.grid.Panel",
    defaults: {
        width: 150
    },
    itemId: 'rtAttributeDef',

    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('rtAttributeDef');
        var controller = Ext.create('CGP.mmaterialprocess.mbomrttype.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbomrttype.store.RtAttributeDef", {
            data: []
        });
        me.features = [{
            ftype: 'grouping',
            groupHeaderTpl: [
                i18n.getKey('attributeType') + '：',
                '<span style="color:red;">{name:this.belongsToParent}</span>',
                ' ',
                {
                    belongsToParent: function (name) {
                        if (name === true) {
                            return '父属性'
                        } else {
                            return '自有属性'
                        }
                    }
                }
            ]

        }],
            me.columns = [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    sortable: false,
                    resizable: false,
                    width: 70,
                    menuDisabled: true,
                    dataIndex: 'belongsToParent',
                    items: [
                        /*{
                            iconCls: 'icon_edit icon_margin',
                            tooltip: i18n.getKey('update'),
                            isDisabled: function() {
                                return arguments[4].get('belongsToParent');
                            },
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var isEdit = record.get('belongsToParent');
                                if(isEdit){
                                    Ext.Msg.alert('提示','此为父属性，不允许删除和修改！');
                                }else{
                                    var store = me.getStore();
                                    var editOrNew = 'modify';
                                    var data = me.allAttributeStore.getById(record.get('rtAttributeDef')['_id']);
                                    var attributeMsg = '编号：' + data.get('_id') + '\n' + '名称：' + data.get('name') + '\n' + '代码：' + data.get('code');
                                    record.attributeMsg = attributeMsg;
                                    controller.editAttribute(store, record, editOrNew);
                                }

                            }
                        }*/{
                            iconCls: 'icon_query icon_margin',
                            itemId: 'actionquery',
                            tooltip: i18n.getKey('check') + i18n.getKey('attribute'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                JSOpen({
                                    id: "rtattribute_edit",
                                    url: path + 'partials/mmaterialprocess/mbomrtattribute/edit.html?id=' + record.get('_id'),
                                    title: '修改_rtattribute',
                                    refresh: true
                                });
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actiondelete',
                            tooltip: i18n.getKey('remove'),
                            isDisabled: function () {
                                return arguments[4].get('belongsToParent');
                            },
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var isEdit = record.get('belongsToParent');
                                if (isEdit) {
                                    Ext.Msg.alert('提示', '此为父属性，不允许删除和修改！');
                                } else {
                                    var store = view.getStore();
                                    store.removeAt(rowIndex);
                                }
                            }
                        }/*,{
                            iconCls: 'icon_query icon_margin',
                            itemId: 'actionquery',
                            tooltip: i18n.getKey('check')+i18n.getKey('attribute'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                JSOpen({
                                    id: "rtattribute_edit",
                                    url: path + 'partials/mmaterialprocess/rtattribute/edit.html?id=' + record.get('_id'),
                                    title: '修改_rtattribute',
                                    refresh: true
                                });
                            }
                        }*/
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    itemId: 'name',
                    sortable: false
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    itemId: 'code',
                    sortable: false
                },
                {
                    dataIndex: 'required',
                    text: i18n.getKey('required'),
                    itemId: 'required'
                },
                {
                    dataIndex: 'valueType',
                    text: i18n.getKey('valueType'),
                    itemId: 'valueType'
                },
                {
                    dataIndex: 'valueDefault',
                    text: i18n.getKey('valueDefault'),
                    itemId: 'valueDefault',
                    width: 150,
                    renderer: function (value, metaData, record) {
                        var options = record.get('options');
                        if (!Ext.isEmpty(value) && options.length > 0) {
                            var result = '';
                            options.map(function (item) {
                                if (item.value == value) {
                                    result += '选项名：' + item.name + '<br>';
                                    result += '选项值：' + item.value + '<br>';
                                }
                            })
                            return result;
                        } else {
                            return value;
                        }
                    }
                },
                {
                    dataIndex: 'selectType',
                    text: i18n.getKey('selectType'),
                    itemId: 'selectType',
                    renderer: function (value) {
                        var map = {
                            NON: '输入型',
                            SINGLE: '单选型',
                            MULTI: '多选型'
                        }
                        return map[value];
                    }
                },
                {
                    dataIndex: 'arrayType',
                    text: i18n.getKey('arrayType'),
                    itemId: 'arrayType'
                }, {
                    dataIndex: 'customTypeId',
                    text: i18n.getKey('customType'),
                    itemId: 'customTypeId'
                }, {
                    dataIndex: 'depth',
                    text: i18n.getKey('depth'),
                    width: 200,
                    itemId: 'depth'
                },
                {
                    dataIndex: 'sortOrder',
                    text: i18n.getKey('sortOrder'),
                    width: 200,
                    itemId: 'sortOrder'
                },
                {
                    dataIndex: 'belongsToParent',
                    text: i18n.getKey('belongToParent'),
                    width: 200,
                    itemId: 'belongsToParent'
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    text: i18n.getKey('options'),
                    dataIndex: 'options',
                    width: 200,
                    xtype: 'arraycolumn',
                    itemId: 'options',
                    sortable: false,
                    lineNumber: 2,
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        metadata.style = "font-weight:bold";
                        return value['name'];
                    }
                }
            ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add') + i18n.getKey('rtAttributeDef'),
                iconCls: 'icon_create',
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var editOrNew = 'add';
                    var filterData = grid.getStore().data.items;
                    controller.editAttribute(grid.getStore(), null, editOrNew, filterData);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
    },
    getValue: function () {
        var me = this;
        var attributesToRtTypes = [];
        me.store.data.items.forEach(function (item) {

            //var attributeData = item.data;
            var belongsToParent = item.data.belongsToParent;
            var attributesToRtType = {
                "idReference": item.data['_id'],
                "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef"
            };

            if (!belongsToParent) {
                attributesToRtTypes.push({
                    rtAttributeDef: attributesToRtType,
                    sortOrder: item.data.sortOrder
                });
            }
        });
        return attributesToRtTypes;
    },

    refreshData: function (record) {

        var me = this;
        var store = me.getStore();
        store.removeAll();
        Ext.Ajax.request({
            url: mBomApiPath + 'api/rtTypes/' + record.get('_id') + '/rtAttributeDefs',
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success == true) {
                    store.add(responseMessage.data);
                } else {
                    Ext.Msg.alert("提示", "请求错误:" + responseMessage.data.message);
                }

            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
        /*store.proxy.url = adminPath + 'api/rtTypes/'+record.get('_id')+'/rtAttributeDefs';
        var attributesToRtTypes = record.get('attributesToRtTypes');
        store.add(attributesToRtTypes);*/
    }

})
