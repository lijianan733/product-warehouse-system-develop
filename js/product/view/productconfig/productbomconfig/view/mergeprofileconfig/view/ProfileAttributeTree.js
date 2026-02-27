/**
 * @Description:
 * @author nan
 * @date 2024/5/6
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileGridCombo',
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.controller.Controller'
])
Ext.define('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileAttributeTree', {
    extend: 'Ext.tree.Panel',
    alias: 'widget.profile_attribute_tree',
    rootVisible: false,
    productId: null,
    attributeVersionId: null,
    type: 'source',//source target
    profileStore: null,//需要一个已经加载完数据的profileStore
    buildTreeData: function (profileRecordData) {
        //转换profileStore为一棵指定格式的
        var me = this;
        var treeData = [];
        var profile = profileRecordData;
        var groups = profile.groups || [];
        var groupsData = [];
        var iconPath = me.type == 'source' ? path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png' : path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_red.png';
        for (var j = 0; j < groups.length; j++) {
            var group = groups[j];
            var attributes = [];
            group.attributes.forEach(function (item) {
                var config = {
                    partnerId: profile._id + '_' + group._id,
                    text: `<a  class=colorpick style="border:0px;height: 13px;width: 13px;background-color:green;"></a>`
                        + '  skuCode :' + item.code + ' (' + item.id + ')',
                    type: 'attribute',
                    leaf: true,
                    rawData: item,
                    profileId: profile._id,
                    nodeType: me.type,
                    attribute: item.attribute,
                    id: group._id + '_' + item.id + '_' + item.id,
                    icon: iconPath,
                };
                if (me.multiselect == true) {
                    config.checked = false;
                }
                attributes.push(config)
            })
            groupsData.push({
                text: `<a  class=colorpick style="border:0px;height: 13px;width: 13px;background-color:#0A74DA;"></a>`
                    + '  groupCode : ' + (group.code || group.name) + ' (' + group._id + ')',
                type: 'group',
                leaf: false,
                nodeType: me.type,
                partnerId: profile._id,
                profileId: profile._id,
                id: profile._id + '_' + group._id,
                icon: iconPath,
                rawData: group,
                children: attributes
            });
        }
        treeData.push({
            text: 'profileCode : ' + profile.code + ' (' + profile._id + ')',
            type: 'profile',
            leaf: false,
            id: profile._id,
            icon: iconPath,
            rawData: profile,
            nodeType: me.type,
            children: groupsData
        });
        return treeData;
    },
    loadTreeData: function (profileRecordData) {
        var me = this;
        me.suspendLayouts();
        var treeData = me.buildTreeData(profileRecordData);
        var root = me.getRootNode();
        root.removeAll();
        root.appendChild(treeData);
        me.expandAll();
        me.resumeLayouts();
        me.doLayout();
    },
    selectProfileRecord: function (profileId) {
        var me = this;
        me.setLoading(true);
        var gridCombo = me.down('[itemId=profileGridCombo]');
        gridCombo.setValue(null);
        if (Ext.isEmpty(profileId)) {
            var task = new Ext.util.DelayedTask(function () {
                if (gridCombo.store.getCount() == 0) {
                    task.delay(1000);
                } else {
                    var record = gridCombo.store.getAt(0);
                    gridCombo.setValue(record.getData());
                    me.setLoading(false);
                }
            });
            task.delay(0)
        } else {
            gridCombo.setInitialValue([profileId]);
            me.setLoading(false);
        }
    },
    totalMerge: function () {
        var leftTreePanel = this;
        var rightPanel = leftTreePanel.ownerCt.getComponent('rightPanel');
        var leftRoot = leftTreePanel.getRootNode();
        var leftProfileNode = leftRoot.findChildBy(function (item) {
            if (item.raw.type == 'profile') {
                return true;
            }
        }, null, true);
        var rightRoot = rightPanel.getRootNode();
        var rightProfileNode = rightRoot.findChildBy(function (item) {
            if (item.raw.type == 'profile') {
                return true;
            }
        }, null, true)
        if (leftProfileNode.childNodes.length > 0) {
            //判断group code是否已经存在
            for (let i = 0; i < leftProfileNode.childNodes.length; i++) {
                var item = leftProfileNode.childNodes[i];
                var rawData = item.raw.rawData;
                var isExtra = false;
                var extraNode = null;
                rightProfileNode.childNodes.map(function (rightNode) {
                    if (rightNode.raw.rawData._id === rawData._id) {//以后需要改为code
                        isExtra = true;
                        extraNode = rightNode;
                    }
                });
                if (isExtra) {
                    new Set(item.childNodes).forEach(function (item, index) {
                        extraNode.appendChild(item);
                    });
                } else {
                    rightProfileNode.appendChild(item);
                }
                i--;
            }
        }
    },
    initComponent: function () {
        var me = this;
        var profileStore = me.profileStore;
        me.store = Ext.create('Ext.data.TreeStore', {
            fields: [
                'id', 'text', 'children', 'type', 'attribute'
            ],
            proxy: {
                type: 'memory'
            },
            root: {
                expanded: true,
                children: []
            }
        });
        me.tbar = {
            items: [
                {
                    xtype: 'profile_grid_combo',
                    productId: me.productId,
                    itemId: 'profileGridCombo',
                    attributeVersionId: me.attributeVersionId,
                    profileStore: profileStore,
                    lastQuery: '',
                    fieldLabel: me.type == 'source' ? '源Profile' : '目标Profile',
                    listeners: {
                        change: function (gridCombo, newValue, oldValue) {
                            if (Ext.Object.isEmpty(newValue)) {
                                me.getRootNode().removeAll();
                            } else {
                                var data = gridCombo.getArrayValue();
                                me.loadTreeData(data);
                            }
                        },
                    }
                },
                '->',
                {
                    xtype: 'button',
                    text: '整个合并',
                    hidden: me.type == 'target',
                    iconCls: 'icon_arrow_merge',
                    tooltip: '把整个源profile中的结构都合并到目标profile中，' +
                        '如果遇到code值相等的分组，则合为一个，如果分组code不同，则作为新的分组',
                    handler: function (btn) {
                        //先调用判断是否有相同的skuId
                        var controller = Ext.create('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.controller.Controller');
                        var leftTreePanel = btn.ownerCt.ownerCt;
                        var rightTreePanel = leftTreePanel.ownerCt.getComponent('rightPanel');
                        var sourceProfile = leftTreePanel.down('[itemId=profileGridCombo]').getArrayValue();
                        var targetProfile = rightTreePanel.down('[itemId=profileGridCombo]').getArrayValue();
                        if (sourceProfile) {
                            var isExtra = controller.judgeSameSkuId(sourceProfile, targetProfile);
                            if (isExtra == false) {
                                me.totalMerge();
                            }
                        }
                    }
                }
            ]
        };
        me.callParent();
    }
})
