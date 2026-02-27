/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PreprocessTemplateLayoutConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DSSheetTemplate',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        'CGP.compose.pageconfig.model.PageConfigModel',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElementSize'
    ],
    autoScroll: true,
    scroll: 'vertical',
    width: "100%",
    border: false,
    padding: '0 20 20',
    layout: 'vbox',
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    data: null,
    getSheetTemplateIds: function () {
        const me = this,
            result = [],
            sheetTemplates = me.getComponent('sheetTemplates'),
            value = sheetTemplates.diyGetValue();

        value.forEach(item => {
            result.push(item['_id']);
        })
        return result;
    },
    initComponent: function () {
        var me = this;
        var elementStore = Ext.data.StoreManager.get('composingElStore'),
            controller = Ext.create('CGP.compose.dspagetemplateconfig.controller.Controller'),
            store = Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: '_id',
                        type: 'int',
                        useNull: true
                    }, {
                        name: 'templateFileName',
                        type: 'string'
                    }, {
                        name: 'productType',
                        type: 'string'
                    }, {
                        name: 'description',
                        type: 'string'
                    }, {
                        name: 'sheetType',
                        type: 'string'
                    }, {
                        name: 'index',
                        type: 'int'
                    }, {
                        name: 'dataSourceId',
                        type: 'int'
                    }, {
                        name: 'strategy',
                        type: 'string'
                    }, {
                        name: 'condition',
                        type: 'string'
                    }, {
                        name: 'fileNameSuffix',
                        type: 'string'
                    }, {
                        name: 'textTemplateFileName',
                        type: 'string'
                    }, {
                        name: 'impressionPlaceholders',
                        type: 'array'
                    }, {
                        name: 'placeholders',
                        type: 'array'
                    }
                ],
                limit: 1000,
                proxy: {
                    type: 'pagingmemory',
                    data: []
                },
            })

        function deepCopy(obj) {
            if (Ext.isObject(obj)) {
                var copy = {};
                Ext.Object.each(obj, function (key, value) {
                    copy[key] = deepCopy(value);
                });
                return copy;
            } else if (Ext.isArray(obj)) {
                var copy = [];
                Ext.Array.each(obj, function (item) {
                    copy.push(deepCopy(item));
                });
                return copy;
            } else {
                return obj;
            }
        }

        me.items = [
            {
                xtype: 'fieldcontainer',
                fieldLabel: i18n.getKey('sheetTemplates'),
                width: 1400,
                maxHeight: 520,
                allowBlank: false,
                margin: '10 0 30 0',
                itemId: 'sheetTemplates',
                name: 'sheetTemplateIds',
                isValid: function (comp) {
                    var items = comp?.items.items;
                    return items?.every(item => {
                        return item.isValid() === true;
                    })
                },
                getName: function (comp) {
                    return comp?.name;
                },
                validate: function (comp) {
                    return comp.isValid();
                },
                getErrors: function () {
                    return '不允许为空';
                },
                clearInfo: function (comp) {
                    const items = comp.items.items;
                    items.forEach(item => {
                        item.removeAll();
                    })
                },
                isDirty: function () {
                    return true;
                },
                diyGetValue: function (comp) {
                    const me = this,
                        sheetTemplates = me.getComponent('sheetTemplates');

                    return sheetTemplates.diyGetValue();
                },
                setInitialValue: function (ids) {
                    const me = this,
                        sheetTemplates = me.getComponent('sheetTemplates');

                    sheetTemplates.setInitialValue(ids);
                },
                items: [
                    {
                        xtype: 'gridfieldhascomplementarydata',
                        itemId: 'sheetTemplates',
                        name: 'sheetTemplateIds',
                        isValid: function (comp) {
                            var items = comp?.items.items;
                            return items?.every(item => {
                                return item.isValid() === true;
                            })
                        },
                        getName: function (comp) {
                            return comp?.name;
                        },
                        validate: function (comp) {
                            return comp.isValid();
                        },
                        getErrors: function () {
                            return '不允许为空';
                        },
                        clearInfo: function (comp) {
                            const items = comp.items.items;
                            items.forEach(item => {
                                item.removeAll();
                            })
                        },
                        isDirty: function () {
                            return true;
                        },
                        getFieldLabel: function (comp) {
                            return comp?.title;
                        },
                        setInitialValue: function (ids) {
                            const me = this,
                                grid = me._grid;
                            // url = adminPath + `api/dynamicsize/sheettemplates?page=1&start=0&limit=1000&filter=[{"name":"includeIds","type": "string","value": "[${ids}]"}]`,

                            ids.forEach(itemId => {
                                var url = adminPath + `api/dynamicsize/sheettemplates?page=1&start=0&limit=1000&filter=[{"name":"_id","type": "number","value": ${itemId}}]`,
                                    queryData = controller.getQuery(url);

                                queryData.forEach(item => {
                                    store.proxy.data.push(item);
                                })
                            })

                            store.load();
                        },
                        fieldLabel: i18n.getKey('sheetTemplates'),
                        width: 1200,
                        maxHeight: 500,
                        autoScroll: true,
                        valueSource: 'storeProxy',
                        gridConfig: {
                            selType: 'checkboxmodel',
                            store: store,
                            allowScroll: true,
                            viewConfig: {
                                listeners: {
                                    drop: function (node, Object, overModel, dropPosition, eOpts) {
                                        var view = this,
                                            store = view.store,
                                            rows = view.getNodes();

                                        var newData = [];
                                        for (var i = 0; i < rows.length; i++) {
                                            var recordId = rows[i].getElementsByClassName('x-grid-cell-inner')[3].innerHTML;
                                            var recordData = store.proxy.data.find(function (record) {
                                                return record['_id'] == recordId;
                                            });

                                            if (recordData) {
                                                recordData.serialNumber = i + 1;
                                                newData.push(recordData);
                                            }
                                        }

                                        store.proxy.data = newData;
                                        store.sort('serialNumber', 'ASC');
                                        store.sync(); // 保存修改后的数据到数据源
                                        view.refresh();
                                    }
                                },
                                enableTextSelection: true,
                                enableRowNumberLineMove: true,
                                plugins: {
                                    ptype: 'gridviewdragdrop',
                                    dragText: 'Drag and drop to reorganize',
                                }
                            },
                            tbar: {
                                items: [
                                    {
                                        text: i18n.getKey('add'),
                                        iconCls: 'icon_create',
                                        handler: function (btn) {
                                            var grid = btn.ownerCt.ownerCt,
                                                me = grid.ownerCt;
                                            var win = Ext.create('GridFieldWithCRUD.DataWindow', Ext.Object.merge({
                                                gridField: me,
                                                outGrid: grid,
                                                isReadOnly: me.readOnly,
                                                data: null,
                                                winTitle: me.winTitle,
                                                excludeIdType: me.excludeIdType,
                                                saveHandler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    var winGrid = win.getComponent('grid').grid;
                                                    var selection = winGrid.selectedRecords.items;
                                                    if (selection.length > 0) {
                                                        selection.forEach(item => {
                                                            grid.store.proxy.data.push(item['data']);
                                                        })
                                                        grid.store.load();
                                                        win.close();
                                                    } else {
                                                        Ext.Msg.alert('提示', '请选择一条数据!');
                                                    }
                                                },
                                                searchGridCfg: Ext.clone(me.searchGridCfg),
                                            }, me.dataWindowCfg));
                                            win.show();
                                        }
                                    },
                                    {
                                        text: i18n.getKey('批量删除'),
                                        iconCls: 'icon_remove',
                                        handler: function (btn) {
                                            var grid = btn.ownerCt.ownerCt,
                                                newData = [], // 创建一个新的数组，用于存储没有被删除的数据
                                                selectedRecords = grid.getSelectionModel().getSelection(),
                                                cloneData = deepCopy(grid.store.proxy.data);

                                            Ext.Msg.confirm('提示', '批量删除所选数据!', function (confirm) {
                                                if (confirm === 'yes') {
                                                    cloneData.forEach((dataItem) => {
                                                        const dataItemId = dataItem['_id'];
                                                        let shouldDelete = false;
                                                        selectedRecords.forEach((selectItem) => {
                                                            const selectItemId = selectItem.data['_id'];
                                                            if (+dataItemId === +selectItemId) {
                                                                shouldDelete = true;
                                                            }
                                                        });
                                                        if (!shouldDelete) {
                                                            newData.push(dataItem); // 将没有被删除的数据添加到新数组中
                                                        }
                                                    });
                                                    grid.store.proxy.data = newData; // 将新数组赋值给原始数组
                                                    grid.store.load();
                                                }
                                            })
                                        }
                                    },
                                    {
                                        xtype: 'displayfield',
                                        width: 160,
                                        value: '选中行号拖拽调整选项顺序',
                                        fieldStyle: {
                                            color: 'red'
                                        },
                                    }
                                ]
                            },
                            columns: [
                                {
                                    text: i18n.getKey('id'),
                                    dataIndex: '_id',
                                    xtype: 'gridcolumn',
                                    itemId: '_id',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('productType'),
                                    dataIndex: 'productType',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'productType',
                                    sortable: true,
                                    renderer: function (value, metadata, record) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('templateFileName'),
                                    dataIndex: 'templateFileName',
                                    xtype: 'gridcolumn',
                                    flex: 2,
                                    itemId: 'templateFileName',
                                    renderer: function (value, metadata, record) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('sheetType'),
                                    dataIndex: 'sheetType',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'sheetType',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('index'),
                                    dataIndex: 'index',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'index',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('strategy'),
                                    dataIndex: 'strategy',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'strategy',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('fileNameSuffix'),
                                    dataIndex: 'fileNameSuffix',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'fileNameSuffix'
                                },
                                {
                                    text: i18n.getKey('textTemplateFileName'),
                                    dataIndex: 'textTemplateFileName',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    itemId: 'textTemplateFileName'
                                }
                            ],
                        },
                        searchGridCfg: {
                            filterCfg: {
                                header: false,
                                items: [
                                    {
                                        name: '_id',
                                        xtype: 'numberfield',
                                        isLike: false,
                                        hideTrigger: true,
                                        fieldLabel: i18n.getKey('id'),
                                        itemId: 'id'
                                    },
                                    {
                                        xtype: 'textfield',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('productType'),
                                        name: 'productType',
                                        itemId: 'productType',
                                    }
                                ]
                            },
                            gridCfg: {
                                editAction: false,
                                deleteAction: false,
                                storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                    clazz: 'CGP.compose.dssheettemplateconfig.store.SheetTemplateConfig'
                                },
                            },
                        },
                    },
                ]
            },
            {
                name: 'templateType',
                xtype: 'combo',
                editable: false,
                allowBlank: false,
                value: 'SVG',
                displayField: 'display',
                valueField: 'value',
                fieldLabel: i18n.getKey('templateType'),
                itemId: 'templateType',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: [{
                        value: 'SVG',
                        display: 'SVG'
                    }, {
                        value: 'PDF',
                        display: 'PDF'
                    }]
                })
            },
            {
                xtype: 'displayfield',
                itemId: 'nullDisplay',
                flex: 1,
                value: ' '
            },
            {
                xtype: 'composingelements',
                name: 'composingElements',
                fieldLabel: i18n.getKey('composingElements'),
                itemId: 'composingElements',
                displayField: '_id',
                valueField: '_id',
                multiSelect: true,
                allowBlank: false,
                haveReset: true,
                editable: false,
                hidden: true,
                store: elementStore
            },
            {
                xtype: 'composingel',
                itemId: 'sizeConfig',
                fieldLabel: i18n.getKey('sizeConfig'),
                name: 'sizeConfigs',
                colspan: 3,
                formComp: me
            },
            // {
            //     xtype:'expressioncomposing',
            //     itemId: 'expressionComposing',
            //     name: 'sizeConfig',
            //     hidden:true
            // }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.hidden && item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var showAssociated = true;
        var items = me.items.items;
        if (data['composingElements'] && !Ext.isEmpty(data['composingElements'])) {
            me.getComponent('composingElements').setVisible(true);
            me.getComponent('sizeConfig').disable();
            me.getComponent('sizeConfig').hide();
        }
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.itemId === "sheetTemplates") {
                    //分页gridcombo load 所有model 后赋值
                    var sheetData = data['sheetTemplates'] || data['sheetTemplateIds'];
                    var ids = [];
                    item.sheetData = sheetData;
                    Ext.Array.each(sheetData, function (item) {
                        var id = '';
                        if (Ext.isObject(item)) {
                            id = item.sheetTemplateId;
                        } else {
                            id = item;
                        }
                        ids.push(id);
                    });
                    item.setInitialValue(ids);
                } else if (item.itemId === "composingElements") {
                    var ids = data['composingElements'] || [];
                    item.setInitialValue(ids);
                } else {
                    item.setValue(data[item.name]);
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {"clazz": 'com.qpp.impression.domain.container.PreprocessTemplateLayoutConfig'};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.itemId == "sheetTemplates") {
                data[item.name] = me.getSheetTemplateIds();
            } else if (item.xtype == "composingelements") {
                data[item.name] = item.getSubmitValue();
            } else {
                data[item.name] = item.getValue();
            }
        });
        //如果有composingElements则是旧配置,就配置有sheetTemplates和composingElements字段
        if (data.composingElements && data.composingElements.length > 0) {
            var sheetTemplates = me.getComponent('sheetTemplates');
            var sheetData = sheetTemplates.sheetData;
            data.sheetTemplates = data.sheetTemplateIds.map(function (sheetId) {
                var condition = '';
                sheetData.map(function (sheetDataItem) {
                    if (sheetDataItem.sheetTemplateId == sheetId) {
                        condition = sheetDataItem.condition;
                    }
                });
                return {
                    sheetTemplateId: sheetId['_id'],
                    condition: condition || {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "Boolean",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(p){ return true; }",
                    }
                }
            });
            delete data.sheetTemplateIds;
        }
        return data;
    }
});
