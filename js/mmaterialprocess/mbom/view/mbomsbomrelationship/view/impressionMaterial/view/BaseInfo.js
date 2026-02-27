Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.model.PMVTModel'
])
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.view.BaseInfo', {
    extend: 'Ext.form.Panel',
    alias: 'widget.infodetail',
    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 100
    },
    bodyStyle: 'border-top:0;border-color:white;',
    header: false,
    itemId: 'baseInfo',
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                fieldLabel: i18n.getKey('impressionType'),
                name: 'impressionType',
                xtype: 'combo',
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', 'value'],
                    data: [{
                        name: 'CMYK',
                        value: 'CMYK'
                    }, {
                        name: 'UV',
                        value: 'UV'
                    }, {
                        name: 'SCODIX',
                        value: 'SCODIX'
                    }]
                }),
                displayField: 'value',
                valueField: 'name',
                queryMode: 'local',
                itemId: 'impressionType'
            },
            {
                name: 'order',
                xtype: 'numberfield',
                //hideTrigger: true,
                autoStripChars: true,
                allowExponential: false,
                allowDecimals: false,
                fieldLabel: i18n.getKey('sortOrder'),
                itemId: 'sortOrder'
            },
            {
                name: 'pmvtIds',
                xtype: 'arraydatafield',
                itemId: 'excludes',
                allowBlank: true,
                fieldLabel: i18n.getKey('pmvtIds'),
                resultType: 'Array',//该组件获取结果和设置值的数据类型,
            },{
                name: 'pmvtCodes',
                xtype: 'arraydatafield',
                itemId: 'pmvtCodes',
                allowBlank: true,
                fieldLabel: i18n.getKey('pmvtCodes'),
                resultType: 'Array',//该组件获取结果和设置值的数据类型,
            },
            /*{
                xtype: 'gridfield',
                name: 'pmvtIds',
                itemId: 'pmvtIds',
                allowBlank: true,
                fieldLabel: i18n.getKey('pmvtIds'),
                width: 800,
                autoScroll: true,
                height: 250,
                labelAlign: 'top',
                dataWindowCfg: {
                    width: 950
                },
                gridConfig: {
                    autoScroll: true,
                    viewConfig: {
                        enableTextSelection: true
                    },
                    store: Ext.create('Ext.data.Store', {
                        model: 'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.model.PMVTModel',
                        proxy: {
                            type: 'memory'
                        },
                        data: []
                    }),
                    columns: [
                        {
                            dataIndex: '_id',
                            text: i18n.getKey('id'),
                            renderer: function (value, metadata) {
                                return value;
                            }
                        },
                        {
                            dataIndex: 'name',
                            text: i18n.getKey('name'),
                            renderer: function (value, metadata) {
                                return value;
                            }
                        },
                        {
                            dataIndex: 'productMaterialViewTypeId',
                            text: i18n.getKey('productMaterialViewTypeId'),
                            width: 200,
                            renderer: function (value, metadata) {
                                return value;
                            }
                        },
                        {
                            dataIndex: 'materialPath',
                            text: i18n.getKey('materialPath'),
                            width: 200,
                            renderer: function (value, metadata) {
                                return value;
                            }
                        },
                        {
                            dataIndex: 'materialViewType',
                            text: i18n.getKey('materialViewType'),
                            flex: 1,
                            minWidth: 200,
                            tdCls: 'vertical-middle',
                            xtype: 'componentcolumn',
                            itemId: 'materialViewType',
                            renderer: function (value, metadata) {
                                var name = '';
                                if (!Ext.isEmpty(value['name'])) {
                                    name = value['name'];
                                }
                                var description = '';
                                if (!Ext.isEmpty(value['description'])) {
                                    description = value['description'];
                                }
                                var result = i18n.getKey('id') + '：' + '(' + value['_id'] + ')' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                                    + i18n.getKey('description') + '：' + description;
                                metadata.tdAttr = 'data-qtip="' + result + '"';
                                return result;
                            }
                        }
                    ],
                    tbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var outGrid = btn.ownerCt.ownerCt;
                                var productStore = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ProductStore', {});
                                var designStore = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ProductDesignCfgStore', {
                                    autoLoad: false,
                                });
                                var lastWin = Ext.create('Ext.window.Window', {
                                    modal: true,
                                    constrain: true,
                                    layout: 'fit',
                                    title: i18n.getKey('选择PMVT'),
                                    items: [
                                        {
                                            xtype: 'errorstrickform',
                                            defaults: {
                                                margin: '5 25 5 25',
                                                width: 350
                                            },
                                            items: [
                                                {
                                                    name: 'product',
                                                    xtype: 'gridcombo',
                                                    itemId: 'product',
                                                    fieldLabel: i18n.getKey('product'),
                                                    multiSelect: false,
                                                    displayField: 'id',
                                                    valueField: 'id',
                                                    labelAlign: 'right',
                                                    store: productStore,
                                                    queryMode: 'remote',
                                                    editable: false,
                                                    matchFieldWidth: false,
                                                    pickerAlign: 'bl',
                                                    gridCfg: {
                                                        store: productStore,
                                                        height: 300,
                                                        width: 550,
                                                        viewConfig: {
                                                            enableTextSelection: true
                                                        },
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('id'),
                                                                width: 80,
                                                                dataIndex: 'id'
                                                            },
                                                            {
                                                                text: i18n.getKey('name'),
                                                                width: 200,
                                                                dataIndex: 'name'
                                                            },
                                                            {
                                                                text: i18n.getKey('sku'),
                                                                flex: 1,
                                                                dataIndex: 'sku'
                                                            }
                                                        ],
                                                        bbar: {
                                                            xtype: 'pagingtoolbar',
                                                            store: productStore,
                                                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                                                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                                            emptyMsg: i18n.getKey('noData')
                                                        }
                                                    },
                                                    filterCfg: {
                                                        height: 80,
                                                        layout: {
                                                            type: 'column',
                                                            columns: 2
                                                        },
                                                        fieldDefaults: {
                                                            width: 200,
                                                            margin: '5 25 5 25'
                                                        },
                                                        items: [
                                                            {
                                                                xtype: 'numberfield',
                                                                fieldLabel: i18n.getKey('id'),
                                                                name: 'id',
                                                                hideTrigger: true,
                                                                isLike: false,
                                                                labelWidth: 40
                                                            },
                                                            {
                                                                xtype: 'textfield',
                                                                fieldLabel: i18n.getKey('sku'),
                                                                name: 'sku',
                                                                labelWidth: 40
                                                            },
                                                        ]
                                                    },
                                                    listeners: {
                                                        change: function (gridCombo, newValue, oldValue) {
                                                            var design = gridCombo.ownerCt.getComponent('design');
                                                            var productId = gridCombo.getSubmitValue()[0];
                                                            if (newValue) {
                                                                var url = adminPath + 'api/productConfigs/products/' + productId;
                                                                JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                                                                    if (success) {
                                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                                        design.store.proxy.extraParams = {
                                                                            filter: Ext.JSON.encode([{
                                                                                name: 'productConfigId',
                                                                                type: 'number',
                                                                                value: responseText.data.id
                                                                            }])
                                                                        };
                                                                        design.store.load();
                                                                        design.setDisabled(false);
                                                                    }
                                                                });
                                                            }
                                                        }
                                                    }
                                                },
                                                {
                                                    name: 'productDesign',
                                                    xtype: 'gridcombo',
                                                    itemId: 'design',
                                                    fieldLabel: i18n.getKey('productDesign'),
                                                    multiSelect: false,
                                                    displayField: 'id',
                                                    disabled: true,
                                                    valueField: 'id',
                                                    labelAlign: 'right',
                                                    store: designStore,
                                                    queryMode: 'remote',
                                                    editable: false,
                                                    matchFieldWidth: false,
                                                    pickerAlign: 'bl',
                                                    gridCfg: {
                                                        store: designStore,
                                                        height: 300,
                                                        width: 550,
                                                        viewConfig: {
                                                            enableTextSelection: true
                                                        },
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('id'),
                                                                dataIndex: 'id',
                                                                itemId: 'id',
                                                                sortable: true,
                                                                width: 100
                                                            },
                                                            {
                                                                text: i18n.getKey('status'),
                                                                dataIndex: 'status',
                                                                itemId: 'status',
                                                                renderer: function (value, metaData, record) {
                                                                    var status = {
                                                                        '0': '删除',
                                                                        '1': '草稿',
                                                                        '2': '测试',
                                                                        '3': '上线'
                                                                    };
                                                                    return status[value];
                                                                }
                                                            },
                                                            {
                                                                text: i18n.getKey('configVersion'),
                                                                dataIndex: 'configVersion',
                                                                itemId: 'configVersion'
                                                            },
                                                            {
                                                                text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                                dataIndex: 'mappingVersion',
                                                                width: 200,
                                                                itemId: 'mappingVersion'
                                                            },
                                                            {
                                                                text: i18n.getKey('configValue'),
                                                                dataIndex: 'configValue',
                                                                width: 200,
                                                                itemId: 'configValue'
                                                            },
                                                            {
                                                                text: i18n.getKey('bomVersions'),
                                                                dataIndex: 'bomCompatibilities',
                                                                xtype: 'arraycolumn',
                                                                minWidth: 200,
                                                                flex: 1,
                                                                sortable: false,
                                                                lineNumber: 5,
                                                                itemId: 'bomVersions'
                                                            }
                                                        ],
                                                        bbar: {
                                                            xtype: 'pagingtoolbar',
                                                            store: designStore,
                                                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                                                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                                            emptyMsg: i18n.getKey('noData')
                                                        }
                                                    },
                                                },
                                            ]
                                        }
                                    ],
                                    bbar: {
                                        xtype: 'bottomtoolbar',
                                        nextStepBtnCfg: {
                                            hidden: false,
                                            handler: function (btn) {
                                                var lastWin = btn.ownerCt.ownerCt;
                                                var form = lastWin.items.items[0];
                                                if (form.isValid() == false) {
                                                    return;
                                                }
                                                var data = form.getValue();
                                                console.log(data)
                                                lastWin.hide();
                                                var pmvtStore = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.PMVTStore', {
                                                    params: {
                                                        filter: Ext.JSON.encode([{
                                                            name: 'productConfigDesignId',
                                                            type: 'number',
                                                            value: data.productDesign.id
                                                        }])
                                                    }
                                                });
                                                var nextWin = Ext.create('Ext.window.Window', {
                                                    modal: true,
                                                    constrain: true,
                                                    layout: 'fit',
                                                    title: i18n.getKey('选择PMVT'),
                                                    items: [
                                                        {
                                                            xtype: 'grid',
                                                            store: pmvtStore,
                                                            width: 800,
                                                            height: 500,
                                                            selType: 'checkboxmodel',
                                                            columns: [
                                                                {
                                                                    dataIndex: '_id',
                                                                    text: i18n.getKey('id'),
                                                                    renderer: function (value, metadata) {
                                                                        return value;
                                                                    }
                                                                },
                                                                {
                                                                    dataIndex: 'name',
                                                                    text: i18n.getKey('name'),
                                                                    renderer: function (value, metadata) {
                                                                        return value;
                                                                    }
                                                                },
                                                                {
                                                                    dataIndex: 'productMaterialViewTypeId',
                                                                    text: i18n.getKey('productMaterialViewTypeId'),
                                                                    width: 200,
                                                                    renderer: function (value, metadata) {
                                                                        return value;
                                                                    }
                                                                },
                                                                {
                                                                    dataIndex: 'materialPath',
                                                                    text: i18n.getKey('materialPath'),
                                                                    width: 200,
                                                                    renderer: function (value, metadata) {
                                                                        return value;
                                                                    }
                                                                },
                                                                {
                                                                    dataIndex: 'materialViewType',
                                                                    text: i18n.getKey('materialViewType'),
                                                                    flex: 1,
                                                                    minWidth: 200,
                                                                    tdCls: 'vertical-middle',
                                                                    xtype: 'componentcolumn',
                                                                    itemId: 'materialViewType',
                                                                    renderer: function (value, metadata) {
                                                                        var name = '';
                                                                        if (!Ext.isEmpty(value['name'])) {
                                                                            name = value['name'];
                                                                        }
                                                                        var description = '';
                                                                        if (!Ext.isEmpty(value['description'])) {
                                                                            description = value['description'];
                                                                        }
                                                                        var result = i18n.getKey('id') + '：' + '(' + value['_id'] + ')' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                                                                            + i18n.getKey('description') + '：' + description;
                                                                        metadata.tdAttr = 'data-qtip="' + result + '"';
                                                                        return result;
                                                                    }
                                                                }
                                                            ],
                                                            bbar: {
                                                                xtype: 'pagingtoolbar',
                                                                store: pmvtStore
                                                            }
                                                        }
                                                    ],
                                                    bbar: {
                                                        xtype: 'bottomtoolbar',
                                                        lastStepBtnCfg: {
                                                            hidden: false,
                                                            handler: function (btn) {
                                                                var nextWin = btn.ownerCt.ownerCt;
                                                                lastWin.show();
                                                                nextWin.close();
                                                            }
                                                        },
                                                        saveBtnCfg: {
                                                            handler: function (btn) {
                                                                var nextWin = btn.ownerCt.ownerCt;
                                                                var grid = nextWin.items.items[0];
                                                                var selections = grid.getSelectionModel().getSelection();
                                                                if (selections.length > 0) {
                                                                    selections.forEach(function (item) {
                                                                        outGrid.store.proxy.data.push(item.getData())
                                                                    })
                                                                    outGrid.store.load();
                                                                    lastWin.close();
                                                                    nextWin.close();
                                                                }
                                                            }
                                                        }

                                                    }
                                                });
                                                nextWin.show();
                                            }
                                        },
                                        saveBtnCfg: {
                                            hidden: true,
                                        }
                                    }
                                })
                                lastWin.show();
                            }
                        }
                    ]
                },
                diySetValue: function (data) {
                    
                    var me = this
                    data = data || [];
                    if (data.length > 0) {
                        var url = adminPath + 'api/productMaterialViewTypes?page=1&start=0&limit=25&filter=' +
                            '[{"name":"includeIds","value":"[' + data.toString() + ']","type":"string"}]';
                        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                me._grid.store.proxy.data = responseText.data.content;
                                me._grid.store.load();
                            }
                        });
                    }
                },
                diyGetValue: function () {
                    var me = this;
                    var data = me.getSubmitValue();
                    var arr = [];
                    for (var i = 0; i < data.length; i++) {
                        arr.push(data[i]._id);
                    }
                    return arr;
                }
            }*/
        ];

        me.title = i18n.getKey('information');
        me.callParent(arguments);

    },
    setValue: function (data) {
        var me = this;
        setTimeout(function () {
            Ext.Array.each(me.items.items, function (item) {
                if (item.diySetValue) {
                    item.diySetValue(data[item.name]);
                } else {
                    item.setValue(data[item.name]);
                }
            });
        }, 500)


    },
    getValue: function () {
        var me = this;
        var data = {};
        Ext.Array.each(me.items.items, function (item) {
            if (item.diyGetValue) {
                data[item.name] = item.diyGetValue();
            } else {
                data[item.name] = item.getValue();
            }
        });
        return data;
    }


});
