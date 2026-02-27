/**
 * @author xiu
 * @date 2023/8/11
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.component.LeftGridPanel", {
    extend: "Ext.grid.Panel",
    rawData: null,//原始值
    centerGridStore: null,
    getValue: function () {
        //遍历整个数，把是叶子节点中的spuRtObjectMappingDTOConfig属性值取出
        const me = this,
            newData = []
        me.rawData.forEach(item => item.value.length && newData.push(item));
        return newData;
    },
    setValue: function (data) {
        if (data) {
            var me = this;
            var gridData = [];
            var map = {
                rotate: [],
                top: [],
                bottom: [],
                left: [],
                right: []
            };
            data.keyValueMap.map(function (item) {
                map[item.key] = item.value;
            });
            for (var i in map) {
                gridData.push({
                    key: i,
                    value: map[i]
                });
            }
            me.rawData = gridData;
            me.store.proxy.data = gridData;
            me.store.load();
            //一个bug,保存后是新的数据源了，但界面上还是用旧的数据源，更新界面显示的数据源
            var selected = me.getSelectionModel().getSelection()[0];
            if (selected) {
                var centerGrid = me.ownerCt.getComponent('centerGrid');
                centerGrid.refreshData(me.rawData, selected);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.rawData = (me.rawData || [
            {
                key: 'rotate',
                value: [],
            },
            {
                key: 'top',
                value: [],
            },
            {
                key: 'bottom',
                value: [],
            },
            {
                key: 'left',
                value: [],
            },
            {
                key: 'right',
                value: [],
            }
        ]);
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'key',
                    type: 'string'
                },
                {
                    name: 'value',
                    type: 'array'
                },
            ],
            proxy: {
                type: 'memory',
                reader: {
                    idProperty: 'key'
                }
            },
            data: me.rawData
        });
        me.centerGridStore.on('load', function () {
            me.store.load();
        });
        me.tbar = {
            height: 37
        };
        me.columns = {
            defaults: {
                menuDisabled: true,
            },
            items: [
                {
                    text: i18n.getKey('重叠区域'),
                    dataIndex: 'key',
                    sortable: false,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('状态'),
                    width: 50,
                    dataIndex: 'value',
                    renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                        var key = record.get('key');
                        var isAccept = false;
                        me.rawData.forEach(item => {
                            if (item.key === key && item.value.length) {
                                isAccept = true
                            }
                        })
                        const gather = {
                                true: {
                                    image: 'accept',
                                    value: '已有配置内容'
                                },
                                false: {
                                    image: 'cog_add',
                                    value: '内容为空,需配置'
                                }
                            },
                            sign = gather[isAccept];
                        metadata.tdAttr = 'data-qtip="' + sign['value'] + '"';
                        return ' <img  style="width: 16px;height: 16px;vertical-align: middle;" ' +
                            'src=' + path + 'ClientLibs/extjs/resources/themes/images/shared/32_32/' + sign['image'] + '.png>';
                    }
                }
            ]
        };
        me.listeners = {
            select: function (rowModel, record) {
                var me = this,
                    leftBomTree = rowModel.view.ownerCt,
                    centerGrid = leftBomTree.ownerCt.getComponent('centerGrid'),
                    keyValueDTO = me.rawData;
                //新建
                if (Ext.isEmpty(keyValueDTO)) {
                    me.rawData = [];
                    keyValueDTO = me.rawData;
                }
                //查出对应节点的数据
                var key = record.get('key');
                var MappingRules = null;
                for (var i = 0; i < keyValueDTO.length; i++) {
                    var item = keyValueDTO[i];
                    if (item.key === key) {
                        MappingRules = item.value;
                        continue;
                    }
                }
                centerGrid.refreshData(MappingRules, record);
            },
        };
        me.callParent();
    },
})
