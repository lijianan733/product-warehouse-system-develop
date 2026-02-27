/**
 * @Description:
 * @author nan
 * @date 2023/11/29
 */
Ext.Loader.syncRequire([
    'CGP.common.commoncomp.ManageGrid',
    'CGP.commonresourcelibrary.store.CommonResourceLibraryStore'
])
Ext.define('CGP.commonresourcelibrary.view.ManageResourceLibraryGrid', {
    extend: 'CGP.common.commoncomp.ManageGrid',
    alias: 'widget.manage_resource_library_grid',
    i18nblock: i18n.getKey('业务类型-资源库（全局）'),
    block: 'commonresourcelibrary',
    editPage: 'edit.html',
    pageText: {
        'create': i18n.getKey('create'),
        'edit': i18n.getKey('edit')
    },
    constructor: function (config) {
        var me = this;
        var store = Ext.create('CGP.commonresourcelibrary.store.CommonResourceLibraryStore');
        var businessTypeStore = Ext.create('CGP.businesstype.store.BusinessTypeStore', {
            pageSize: 1000,
        });
        config.gridCfg = {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id',
                }, {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 200,
                    itemId: 'description',
                }, {
                    text: i18n.getKey('业务类型'),
                    dataIndex: 'businessLib',
                    itemId: 'businessLib',
                    width: 250,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        return JSCreateHTMLTable([
                            {
                                title: i18n.getKey('id'),
                                value: value._id
                            },
                            {
                                title: i18n.getKey('name'),
                                value: value.name
                            },
                            {
                                title: i18n.getKey('resources') + i18n.getKey('type'),
                                value: value.type.split('.').pop()
                            }
                        ]);

                    }
                },
                {
                    text: i18n.getKey('基础PC资源库'),
                    dataIndex: 'library',
                    itemId: 'library',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        mateData.tdAttr = 'data-qtip="查看资源类型"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + value.name + '(' + value._id + ')</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        JSOpen({
                                            id: 'pcresourcelibrarypage',
                                            url: path + 'partials/pcresourcelibrary/main.html?_id=' + value._id,
                                            title: i18n.getKey('基础PC资源库'),
                                            refresh: true
                                        });
                                    });
                                }
                            }
                        };
                    }

                }
            ]
        };
        // 查询输入框
        config.filterCfg = {
            items: [{
                name: '_id',
                xtype: 'textfield',
                hideTrigger: true,
                isLike: false,
                allowDecimals: false,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            }, {
                name: 'businessLib._id',
                xtype: 'combo',
                fieldLabel: i18n.getKey('业务类型'),
                itemId: 'businessLib',
                editable: false,
                valueField: '_id',
                isLike: false,
                displayField: 'name',
                store: businessTypeStore,
            },]
        };
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments)
    },
})