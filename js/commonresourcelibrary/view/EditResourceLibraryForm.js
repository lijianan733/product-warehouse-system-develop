/**
 * @Description:
 * @author nan
 * @date 2023/11/29
 */
Ext.Loader.syncRequire([
    'CGP.commonresourcelibrary.model.CommonResourceLibraryModel',
    'CGP.pcresourcelibrary.store.PCResourceLibraryStore',
    'CGP.businesstype.store.BusinessTypeStore',
    'CGP.pcresourcelibrary.store.PCResourceItemStore',
    'CGP.common.commoncomp.EditForm'
])
Ext.define('CGP.commonresourcelibrary.view.EditResourceLibraryForm', {
    extend: 'CGP.common.commoncomp.EditForm',
    alias: 'widget.edit_resource_library_form',
    i18nblock: i18n.getKey('业务类型-资源库（全局）'),
    block: 'commonResourceLibrary',
    gridPage: 'main.html',
    constructor: function (config) {
        var me = this;
        var businessTypeStore = Ext.create('CGP.businesstype.store.BusinessTypeStore');
        var PCResourceLibraryStore = Ext.create('CGP.pcresourcelibrary.store.PCResourceLibraryStore');
        var defaultResource = Ext.create('Ext.data.Store', {
            model: 'CGP.pcresourcelibrary.model.PCResourceItemModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        config.formCfg = {
            model: 'CGP.commonresourcelibrary.model.CommonResourceLibraryModel',
            remoteCfg: false,
            layout: 'vbox',
            items: [
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    allowBlank: false,
                },
                {
                    name: 'clazz',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('clazz'),
                    hidden: true,
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.pcresource.BusinessLibraryOfCommon',
                    allowBlank: false,
                },
                {
                    name: 'businessLib',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('业务类型'),
                    itemId: 'businessLib',
                    editable: false,
                    allowBlank: false,
                    valueField: '_id',
                    displayField: 'name',
                    matchFieldWidth: false,
                    store: businessTypeStore,
                    gridCfg: {
                        height: 400,
                        width: 800,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                            }, {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                width: 200,
                            }, {
                                text: i18n.getKey('resources') + i18n.getKey('type'),
                                dataIndex: 'type',
                                width: 200,
                                renderer: function (value) {
                                    return value.split('.').pop();
                                }
                            },
                            {
                                text: i18n.getKey('description'),
                                dataIndex: 'description',
                                flex: 1,
                            }
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: businessTypeStore,
                        }
                    },
                    gotoConfigHandler: function () {
                        var me = this;
                        var id = me.getSubmitValue()[0];
                        JSOpen({
                            id: 'businesstypepage',
                            url: path + 'partials/businesstype/main.html?_id=' + id,
                            title: i18n.getKey('业务类型'),
                            refresh: true
                        });
                    },
                    diyGetValue: function () {
                        var id = this.getSubmitValue()[0];
                        return {
                            clazz: "com.qpp.cgp.domain.pcresource.BusinessLibrary",
                            _id: id
                        }
                    },
                    diySetValue: function (data) {
                        if (data) {
                            this.setInitialValue([data._id]);
                        }
                    },
                    listeners: {
                        change: function (combo, newValue, oldValue) {
                            var record = combo.store.getById(newValue);
                            var pcResourceLibrary = combo.ownerCt.getComponent('library');
                            pcResourceLibrary.setDisabled(false);
                            if (record) {
                                var type = record.getData().type;
                                PCResourceLibraryStore.proxy.extraParams = {
                                    filter: Ext.JSON.encode([{
                                        name: 'type',
                                        type: 'string',
                                        value: type
                                    }])
                                };
                                PCResourceLibraryStore.load();
                                if (!Ext.isEmpty(oldValue)) {
                                    pcResourceLibrary.setValue();
                                    pcResourceLibrary.setRawValue();
                                }
                            }
                        }
                    }
                },
                {
                    name: 'library',
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('基础PC资源库'),
                    allowBlank: false,
                    itemId: 'library',
                    displayField: 'displayInfo',
                    valueField: '_id',
                    store: PCResourceLibraryStore,
                    matchFieldWidth: false,
                    editable: false,
                    haveReset: true,
                    disabled: true,
                    multiSelect: false,
                    gridCfg: {
                        height: 350,
                        width: 800,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id'
                            }, {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                width: 200,
                            },
                            {
                                text: i18n.getKey('description'),
                                dataIndex: 'description',
                                width: 350,
                            },
                            {
                                text: i18n.getKey('resources') + i18n.getKey('type'),
                                dataIndex: 'type',
                                width: 150,
                                flex: 1,
                                renderer: function (value) {
                                    var type = value.split('.').pop();
                                    return type;
                                }
                            },
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: PCResourceLibraryStore,
                        }
                    },
                    gotoConfigHandler: function () {
                        var me = this;
                        var id = me.getSubmitValue()[0];
                        JSOpen({
                            id: 'pcresourcelibrarypage',
                            url: path + 'partials/pcresourcelibrary/main.html?_id=' + id,
                            title: i18n.getKey('基础PC资源库'),
                            refresh: true
                        });
                    },
                    diySetValue: function (data) {
                        if (data) {
                            this.setInitialValue([data._id]);
                        }
                    },
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            if (!Ext.isEmpty(oldValue)) {
                                var defaultItems = field.ownerCt.getComponent('defaultItems');
                                defaultItems._grid.store.proxy.data = [];
                                defaultItems._grid.store.load();
                            }
                        }
                    }
                },
                {
                    xtype: 'combo',
                    tipInfo: '图片填充方式',
                    valueField: 'value',
                    displayField: 'display',
                    value: 'CROP',
                    editable: false,
                    allowBlank: false,
                    name: 'defaultFillStrategy',
                    itemId: 'defaultFillStrategy',
                    fieldLabel: '图片填充方式',
                    store: {
                        xtype: 'store',
                        fields: ['display', 'value'],
                        /*  默认值为 Crop 裁切
                          CROP = "CROP",
                          //!*拉伸
                          STRETCH = "STRETCH",
                          //!*包含
                          CONTAIN = "CONTAIN"*/
                        data: [
                            {
                                display: '裁切',
                                value: 'CROP'
                            }, {
                                display: '拉伸',
                                value: 'STRETCH'
                            }, {
                                display: '包含',
                                value: 'CONTAIN'
                            },]
                    }
                },
                {
                    xtype: 'gridfieldhascomplementarydata',
                    name: 'defaultItems',
                    itemId: 'defaultItems',
                    fieldLabel: i18n.getKey('默认资源'),
                    width: '90%',
                    autoScroll: true,
                    dataWindowCfg: {
                        width: 950
                    },
                    maxHeight: 600,
                    searchGridCfg: {
                        gridCfg: {
                            editAction: false,
                            deleteAction: false,
                            storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                clazz: 'CGP.pcresourcelibrary.store.PCResourceItemStore',
                            },
                        },
                        filterCfg: {
                            height: 80,
                            header: false,
                            layout: {
                                type: 'table',
                                columns: 2
                            },
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'textfield',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('id'),
                                },
                                {
                                    name: 'tag',
                                    xtype: 'combo',
                                    itemId: 'tag',
                                    fieldLabel: i18n.getKey('tags'),
                                    valueField: 'value',
                                    displayField: 'display',
                                    isLike: false,
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['value', 'display'],
                                        data: [],
                                    }),
                                    diyGetValue: function () {
                                        var data = this.getValue();
                                        if (data) {
                                            return '[' + data.toString() + ']';
                                        }
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'displayDescription.displayName',
                                    itemId: 'displayName',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('displayName'),
                                },
                                {
                                    xtype: 'hiddenfield',
                                    fieldLabel: i18n.getKey('library._id'),
                                    itemId: 'library._id',
                                    name: 'library._id',
                                    value: null,
                                }
                            ],
                            listeners: {
                                beforerender: function () {
                                    var filter = this;
                                    var gridField = this.ownerCt.ownerCt.outGrid.gridField;
                                    var form = gridField.ownerCt;
                                    var library = form.getComponent('library');
                                    var libraryId = library.getSubmitValue()[0];
                                    filter.getComponent('library._id').setValue(libraryId);
                                }
                            }
                        }
                    },
                    gridConfig: {
                        autoScroll: true,
                        store: defaultResource,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                            },
                            {
                                text: i18n.getKey('标签'),
                                dataIndex: 'tag',
                                width: 200,
                            },
                            {
                                text: i18n.getKey('resources'),
                                dataIndex: 'resource',
                                xtype: 'componentcolumn',
                                width: 200,
                                renderer: function (value, mateData, record) {
                                    var str = JSCreateHTMLTable([
                                        {
                                            title: i18n.getKey('resources') + i18n.getKey('type'),
                                            value: value.clazz.split('.').pop()
                                        },
                                        {
                                            title: i18n.getKey('resources') + i18n.getKey('id'),
                                            value: value._id
                                        }
                                    ])
                                    return {
                                        xtype: 'component',
                                        html: str,
                                    }
                                }
                            },
                            {//描述信息
                                text: i18n.getKey('显示的名称'),
                                dataIndex: 'displayDescription',
                                width: 200,
                                renderer: function (value, mateData, record) {
                                    return value.displayName;
                                }
                            },
                            {
                                text: i18n.getKey('显示的资源信息'),
                                dataIndex: 'displayDescription',
                                xtype: 'componentcolumn',
                                width: 120,
                                renderer: function (value, mateData, record) {
                                    if (value.clazz == 'com.qpp.cgp.domain.pcresource.DisplayColor') {
                                        return {
                                            xtype: 'displayfield',
                                            value: ('<a class=colorpick style="background-color:' + value.colorCode + '"></a>' + value.colorCode)
                                        }
                                    } else {
                                        var imageUrl = imageServer + value.thumbnail;
                                        var imageName = value.displayName;
                                        if (imageUrl.indexOf('.pdf') != -1) {
                                            imageUrl += '?format=jpg';
                                        }
                                        return {
                                            xtype: 'imagedisplayfield',
                                            src: imageUrl,
                                            width: 50,
                                            height: 50,
                                            autoEl: 'div',
                                            itemId: 'image',
                                            style: 'cursor: pointer',
                                            title: i18n.getKey('check') + ` < ${imageName} > ` + i18n.getKey('预览图')
                                        }
                                    }
                                }
                            },
                        ],
                        viewConfig: {
                            enableTextSelection: true,
                            plugins: {
                                ptype: 'gridviewdragdrop',
                                dragText: 'Drag and drop to reorganize',
                            },
                            listeners: {
                                drop: function (node, Object, overModel, dropPosition, eOpts) {
                                    var view = this;
                                    JSSetLoading(true, '处理中...');
                                    this.store.suspendAutoSync();//挂起数据同步
                                    view.ownerCt.suspendLayouts();//挂起布局
                                    view.store.suspendEvents(true);//挂起事件粗触发，false表示丢弃事件，true表示阻塞事件队列*/
                                    var data = this.store.data.items.map(function (item) {
                                        return item.raw;
                                    });
                                    this.store.proxy.data = data;
                                    this.store.load();
                                    view.store.resumeEvents();//恢复事件触发
                                    view.ownerCt.resumeLayouts();
                                    JSSetLoading(false, '处理中...');
                                }
                            },
                        },
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                var toolBar = me.getDockedItems('toolbar[dock="top"]')[0];
                                toolBar.add({
                                    xtype: 'displayfield',
                                    value: '<font color="red">上下拖拽调整执行顺序</font>'
                                })
                            }
                        },
                        deleteHandler: function (view, rowIndex, colIndex, dom, event, record) {
                            var store = view.getStore();
                            var id = record.getId();
                            store.proxy.data = store.proxy.data.filter(function (item) {
                                return !(item._id == id);
                            });
                            store.load();
                        },
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getSubmitValue();
                        data = data.map(function (item, index) {
                            return {
                                index: index,
                                item: item
                            }
                        });
                        return data;
                    },
                    diySetValue: function (data) {
                        var me = this;
                        var arr = [];
                        arr = data.map(function (item) {
                            return item.item;
                        });
                        me.setSubmitValue(arr);
                    }
                }
            ]
        };
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.callParent()
    }
})