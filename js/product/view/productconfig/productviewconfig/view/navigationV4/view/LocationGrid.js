/**
 * @author nan
 * @date 2025/8/18
 * @Description:MMVT SMVT PMVT 的本地查询grid
 * 通过接口取回所有数据，然后本地查询过滤
 */
Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.LocationGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.location_grid',
    allMVTData: null,//全部的完整数据
    enableClazz: [
        'com.qpp.cgp.domain.bom.ProductMaterialViewType',
        'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType',
        'com.qpp.cgp.domain.bom.MaterialMvt'
    ],
    loadMVTData: function () {
        var me = this;
        var testData = me.allMVTData;
        me.allMVTData = testData;
        var filter = me.filter;
        var queryData = filter.getQuery();
        //筛选出指定的记录
        var result = me.allMVTData.filter(function (item) {
            return Ext.Array.contains(me.enableClazz, item.clazz);
        });
        queryData.map(function (data) {
            var key = data.name;
            result = result.filter(function (item) {
                var str = String(item[key]);
                return (str.indexOf(data.value) != -1)
            })
        });
        me.grid.store.proxy.data = result;
        me.grid.store.load();
    },
    initComponent: function () {
        var me = this;
        var store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'pagingmemory',
                reader: {
                    idProperty: '_id',//id设置为主键
                }
            },
            pageSize: 5,

            fields: ['_id', 'name', 'materialPath', 'code', 'materialViewType', 'clazz'],
            data: [],
        });
        me.gridCfg = Ext.Object.merge({
            editAction: false,
            deleteAction: false,
            store: store,
            tbar: {
                hidden: true,
            },
            plugins: [
                {
                    ptype: 'show_selected_record',
                    insetIndex: 0
                }
            ],
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    flex: 1
                },
                {
                    dataIndex: 'code',
                    text: i18n.getKey('code'),
                    flex: 1
                },
                {
                    dataIndex: 'clazz',
                    text: i18n.getKey('type'),
                    renderer: function (value) {
                        if (value == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                            return 'PMVT';
                        } else if (value == 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType') {
                            return 'SMVT';
                        } else if (value == 'com.qpp.cgp.domain.bom.MaterialMvt') {
                            return 'MMVT';
                        }
                    }
                },
                {
                    dataIndex: 'materialPath',
                    text: i18n.getKey('materialPath'),
                    flex: 1
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'materialViewType',
                    text: i18n.getKey('materialViewType'),
                    flex: 1,
                    minWidth: 200,
                    renderer: function (value, metadata, record) {
                        var name = '';
                        if (!Ext.isEmpty(value['name'])) {
                            name = value['name'];
                        }
                        var description = '';
                        if (!Ext.isEmpty(value['description'])) {
                            description = value['description'];
                        }
                        var mvtId = record.raw.materialViewType._id;
                        return {
                            xtype: 'container',
                            items: [
                                {
                                    xtype: 'displayfield',
                                    value: i18n.getKey('id') + '：' + '<a href="#" class="click-materialViewType">' + '(' + mvtId + ')' + '</a>'
                                        + '<br>' + i18n.getKey('name') + '：' + name
                                        + '<br>' + i18n.getKey('description') + '：' + description,
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByClassName('click-materialViewType')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function (event) {
                                                JSOpen({
                                                    id: 'materialviewtypepage',
                                                    url: path + 'partials/materialviewtype/main.html?materialViewTypeId=' + mvtId,
                                                    title: i18n.getKey('materialViewType'),
                                                    refresh: true
                                                })
                                            }, false);
                                        }
                                    }
                                }
                            ]
                        }
                    }
                }
            ],

        }, me.gridCfg);
        me.filterCfg = {
            layout: {
                type: 'table',
                columns: 3
            },
            searchActionHandler: function (btn) {
                var me = this;
                var location_grid = me.up('[xtype=location_grid]');
                location_grid.loadMVTData();
            },
            header: false,
            items: [
                {
                    xtype: 'textfield',
                    name: '_id',
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id',
                    isLike: false
                },
                {
                    xtype: 'textfield',
                    name: 'name',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name',
                    isLike: false

                },
                {
                    xtype: 'textfield',
                    name: 'code',
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code',
                    vtype: 'code',
                    isLike: false
                },
                {
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('类型'),
                    valueField: 'value',
                    displayField: 'display',
                    itemId: 'clazz',
                    name: 'clazz',
                    isLike: false,
                    editable: false,
                    store: {
                        xtype: 'store',
                        fields: [{
                            name: 'value',
                            type: 'string'
                        }, {
                            name: 'display',
                            type: 'string'
                        }],
                        data: [
                            {
                                display: 'PMVT',
                                value: 'com.qpp.cgp.domain.bom.ProductMaterialViewType'
                            },
                            {
                                display: 'SMVT',
                                value: 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType'
                            },
                            {
                                display: 'MMVT',
                                value: 'com.qpp.cgp.domain.bom.MaterialMvt'
                            },
                        ]
                    },
                }
            ]
        };
        me.callParent();
        me.on('afterrender', function () {
            me.loadMVTData();
        })
    }
})