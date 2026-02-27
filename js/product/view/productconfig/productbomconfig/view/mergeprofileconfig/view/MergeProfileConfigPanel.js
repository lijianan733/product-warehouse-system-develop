/**
 * @Description:
 * @author nan
 * @date 2024/5/7
 */
Ext.define('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.merge_profile_config_panel',
    title: '合并Profile',
    layout: 'border',
    mergeType: 'single',//single multi
    sourceProductId: null,
    sourceVersionedProductAttributeId: null,
    targetProductId: null,
    targetVersionedProductAttributeId: null,
    tbar: {
        items: [
            {
                xtype: 'button',
                iconCls: 'icon_help',
                text: '节点拖拽规则',
                handler: function () {
                    //profile节点不允许拖拽
                    //
                    //属性只能在分组下
                    //目标profile里的节点不允许修改
                    var arr = [
                        'Sku属性节点只允许放置到分组节点下',
                        '分组节点只能放置在最外层',
                        '目标profile里面的节点不允许修改',
                        '如果Sku属性在目标profile中已经存在，则不允许添加该Sku属性'
                    ];
                    var win = Ext.create('Ext.window.Window', {
                        layout: 'fit',
                        modal: true,
                        constrain: true,
                        width: 320,
                        title: '规则',
                        html: JSCreateListDom(arr, 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;')
                    });
                    win.show();
                }
            },
            {
                xtype: 'displayfield',
                fieldStyle: {
                    display: 'flex',
                    'align-items': 'center'
                },
                value: `<img src="${path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png'}"/>源profile节点`
            },
            {
                xtype: 'displayfield',
                margin: '0 25',
                fieldStyle: {
                    display: 'flex',
                    'align-items': 'center'
                },
                value: `<img src="${path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_red.png'}"/>目标profile节点`
            },
            {
                xtype: 'displayfield',
                fieldStyle: {
                    display: 'flex',
                    'align-items': 'center'
                },
                value: ('<a class=colorpick style="background-color:#0A74DA"></a> 分组节点')

            },
            {
                xtype: 'displayfield',
                margin: '0 25',
                fieldStyle: {
                    display: 'flex',
                    'align-items': 'center'

                },
                value: ('<a class=colorpick style="background-color:green"></a> Sku属性节点')
            }
        ]
    },
    //根据targetProfile中用到哪些sourceProfile，统计出新数据
    diyGetValue: function () {
        var rightPanel = this.getComponent('rightPanel');
        var rootNode = rightPanel.getRootNode();
        var targetProfile = {};
        var allSourceProfile = Ext.data.StoreManager.get('sourceProfileStore');
        var sourceProfileInfo = {};
        var removeGroupId = [];
        rootNode.cascadeBy(function (node) {
            if (node.get('type') == 'profile') {
                var profile = Ext.clone(node.raw.rawData);
                targetProfile = profile;
                targetProfile.groups = [];
            } else if (node.get('type') == 'group') {
                var group = Ext.clone(node.raw.rawData);
                group.attributes = [];
                group.skuAttributes = [];
                if (node.raw.nodeType == 'source') {
                    //来做源的数据节点
                    removeGroupId.push(group._id);
                }
                node.childNodes.map(function (attributeNode) {
                    var attributeData = Ext.clone(attributeNode.raw.rawData);
                    var skuAttributeId = attributeData.id;
                    group.attributes.push(attributeData);
                    group.skuAttributes.push(skuAttributeId);
                    if (attributeNode.raw.nodeType == 'source') {
                        //来做源的数据节点
                        sourceProfileInfo[attributeNode.raw.profileId] = sourceProfileInfo[attributeNode.raw.profileId] || [];
                        sourceProfileInfo[attributeNode.raw.profileId].push(skuAttributeId);
                    }
                })
                targetProfile.groups.push(group);
            }
        });
        console.log(targetProfile);
        var sourceProfiles = [];
        for (var i in sourceProfileInfo) {
            var record = allSourceProfile.findRecord('_id', i);
            var removeIds = sourceProfileInfo[i];
            var profileData = Ext.clone(record.getData());
            profileData.groups = profileData.groups.filter(function (group) {
                var skuAttributes = [];
                group.attributes = group.attributes.filter(function (attr) {
                    if (Ext.Array.contains(removeIds, attr.id)) {
                        return false;
                    } else {
                        skuAttributes.push(attr.id);
                        return true;
                    }
                });
                if (group.attributes.length > 0) {
                    group.skuAttributes = skuAttributes;
                    return true;
                } else {
                    //分为两种情况，一个是整个分组扔过去了，一个是把分组下面的东西都扔过去了
                    if (Ext.Array.contains(removeGroupId, group._id) && group.attributes.length == 0) {
                        return false;
                    } else {
                        return true;
                    }
                }
            });
            sourceProfiles.push(profileData);
        }
        return {
            "sourceProfiles": sourceProfiles,
            "targetProfile": targetProfile
        }
    },
    initComponent: function () {
        var me = this;
        var sourceProfileStore = Ext.data.StoreManager.get('sourceProfileStore');
        var targetProfileStore = Ext.data.StoreManager.get('targetProfileStore');
        me.items = [
            {
                xtype: 'profile_attribute_tree',
                height: '100%',
                flex: 1,
                region: 'west',
                split: true,
                profileStore: sourceProfileStore,
                itemId: 'leftPanel',
                productId: me.sourceProductId,
                attributeVersionId: me.sourceVersionedProductAttributeId,
                type: 'source',//source target
                viewConfig: {
                    plugins: {
                        ptype: "treeviewdragdrop",
                        dragGroup: 'a',
                        dropGroup: 'b',
                    },
                },
                columns: [
                    {
                        xtype: 'treecolumn',
                        dataIndex: 'text',
                        text: '源Profile结构',
                        flex: 1
                    },
                ],

            },
            {
                xtype: 'profile_attribute_tree',
                height: '100%',
                flex: 1,
                profileStore: targetProfileStore,
                productId: me.targetProductId,
                attributeVersionId: me.targetVersionedProductAttributeId,
                region: 'center',
                itemId: "rightPanel",
                type: 'target',//source target
                viewConfig: {
                    plugins: [
                        {
                            ptype: "treeviewdragdrop",
                            enableDrag: true,
                            allowContainerDrops: true,
                            enableDrop: true,
                            dragGroup: 'b',
                            dropGroup: 'a',
                        },
                    ],
                    listeners: {
                        /**
                         *
                         * @param targetNode        for (var j = 0; j < groups.length; j++) {
                         * @param operator The drop position, "before", "after" or "append",
                         * @param data
                         * @returns {boolean}
                         */
                        nodedragover: function (targetNode, operator, DDInfo) {
                            //profile节点不允许拖拽
                            //分组只能放到profile下
                            //属性只能在分组下
                            //目标profile里的节点不允许修改
                            //不能存在相同skuAttribute
                            var treePanel = this.ownerCt;
                            var sourceNode = DDInfo.records[0]
                            var isValid = false;
                            /**
                             * 树里面,是否存在相同的sku节点
                             * @param sourceNode
                             */
                            var judgeSameSkuId = function (sourceNode) {
                                var isExtra = false;
                                var info = [];
                                if (sourceNode.raw.type === 'attribute') {
                                    var skuId = sourceNode.raw.rawData.id;
                                    var skuNode = treePanel.getRootNode().findChildBy(function (node) {
                                        if (node.raw.rawData.id == skuId) {
                                            return true;
                                        }
                                    }, null, true);
                                    if (skuNode) {
                                        isExtra = true;
                                        info.push(skuId);
                                    }
                                } else if (sourceNode.raw.type === 'group') {
                                    sourceNode.childNodes.map(function (child) {
                                        var skuId = child.raw.rawData.id;
                                        var skuNode = treePanel.getRootNode().findChildBy(function (node) {
                                            if (node.raw.rawData.id == skuId) {
                                                return true;
                                            }
                                        }, null, true);
                                        if (skuNode) {
                                            isExtra = true;
                                            info.push(skuId);
                                        }
                                    })
                                }
                                if (isExtra == true) {
                                    Ext.Msg.alert('提醒', `以下Sku属性：${info.toString()}\n已经在目标profile中已经存在,不允许重复添加`);
                                    return false;
                                } else {
                                    return true;
                                }
                            };
                            var judge = function (targetNode, sourceNode) {
                                var sourceNodeType = sourceNode.get('type');
                                var targetNodeType = targetNode.get('type');
                                if (sourceNodeType == 'profile') {
                                    isValid = false;
                                } else if (sourceNodeType == 'group') {
                                    if (targetNodeType == 'profile') {
                                        isValid = true;
                                    } else {
                                        isValid = false;
                                    }
                                } else if (sourceNodeType == 'attribute') {
                                    if (targetNodeType == 'group') {
                                        isValid = true;
                                    } else {
                                        isValid = false;
                                    }
                                }
                                return isValid;
                            }
                            if (operator == 'append') {
                                isValid = judge(targetNode, sourceNode);
                            } else if (operator == 'before' || operator == 'after') {
                                targetNode = targetNode.parentNode;
                                isValid = judge(targetNode, sourceNode);
                            }
                            if (sourceNode.raw.nodeType == 'target') {
                                isValid = false;
                            }
                            isValid = judgeSameSkuId(sourceNode);
                            return isValid;
                        },

                        afterrender: function () {
                            var view = this;
                            new Ext.tree.ViewDropZone({
                                view: view,
                                ddGroup: 'b',
                                allowContainerDrops: view.allowContainerDrops,
                                appendOnly: view.appendOnly,
                                allowParentInserts: view.allowParentInserts,
                                expandDelay: view.expandDelay,
                                dropHighlightColor: view.nodeHighlightColor,
                                dropHighlight: view.nodeHighlightOnDrop,
                                sortOnDrop: view.sortOnDrop,
                                containerScroll: view.containerScroll
                            });
                        }
                    }
                },
                columns: [
                    {
                        xtype: 'actioncolumn',
                        width: 30,
                        items: [
                            {
                                iconCls: 'icon_remove',  // Use a URL in the icon config
                                tooltip: '删除',
                                isDisabled: function (gridView, rowIndex, colIndex, item, record) {
                                    if (record.raw.nodeType == 'target') {
                                        throw '故意的';
                                    } else {
                                        return false;
                                    }
                                },
                                handler: function (gridView, rowIndex, colIndex, a, b, record) {
                                    Ext.Msg.confirm('提醒', '确定删除？', function (selector) {

                                        if (selector == 'yes') {
                                            var leftPanel = gridView.ownerCt.ownerCt.getComponent('leftPanel');
                                            var parentNode = leftPanel.getRootNode().findChild('id', record.raw.partnerId, true);
                                            if (parentNode) {
                                                parentNode.appendChild(record)
                                            } else {
                                                record.parentNode.removeChild(record);
                                            }
                                        }
                                    })
                                }
                            }
                        ]
                    },
                    {
                        xtype: 'treecolumn',
                        dataIndex: 'text',
                        text: '目标Profile结构',
                        flex: 1
                    },
                ],

            },
        ];
        me.callParent();
    }
})
