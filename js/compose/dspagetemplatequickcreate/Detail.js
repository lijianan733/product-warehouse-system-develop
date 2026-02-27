/**
 * @Description:
 * @author nan
 * @date 2024/8/2
 */
Ext.Loader.syncRequire([
    'CGP.compose.dspagetemplatequickcreate.model.Model'
])
Ext.onReady(function () {
    window.gotoConfig = function (id, clazz) {
        console.log(arguments);
        if (clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.SheetTemplateConfig') {
            //大版模板
            JSOpen({
                id: 'dssheettemplateconfigpage',
                url: path + 'partials/compose/dssheettemplateconfig/main.html' +
                    '?_id=' + id,
                title: i18n.getKey('大版模板配置'),
                refresh: true
            });
        } else if (clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.PageTemplateConfig') {
            //小版模板
            JSOpen({
                id: 'dspagetemplateconfigpage',
                url: path + 'partials/compose/dspagetemplateconfig/main.html' +
                    '?_id=' + id,
                title: i18n.getKey('小版模板配置'),
                refresh: true
            })
        } else if (clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.DsDataSource') {
            //数据源
            JSOpen({
                id: 'dsdatasourcepage',
                itemId: 'dsdatasource',
                url: path + 'partials/compose/dsdatasource/main.html?id=' + id,
                title: i18n.getKey('dsdatasource'),
                refresh: true
            });
        } else if (clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.ImpactUrlTemplate') {
            //请求参数
            JSOpen({
                id: 'dsurltemplate',
                url: path + 'partials/compose/dsurltemplate/main.html?id=' + id,
                title: i18n.getKey('dsurltemplate'),
                refresh: true
            });
        } else if (clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.RequestTemplate') {
            //请求模板
            JSOpen({
                id: 'RequestTemplate',
                url: path + 'partials/compose/dsrequesttemplate/main.html?_id=' + id,
                title: i18n.getKey('dsrequesttemplate'),
                refresh: true
            });
        }
    };
    var store = Ext.create('Ext.data.TreeStore', {
        fields: [
            {
                name: 'id',
                type: 'string'
            },
            {
                name: 'dataSourceId',
                type: 'number'
            },
            {
                name: 'clazz',
                type: 'string'
            },
            {
                name: 'description',
                type: 'string'
            },
            {
                name: 'icon',
                type: 'string',
                convert: function (value, record) {
                    var icon = '';
                    if (record.raw.clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.PageTemplateConfig' || record.raw.clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.SheetTemplateConfig') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_purple.png';
                    } else if (record.raw.clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.DsDataSource') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_yellow.png';
                    } else if (record.raw.clazz == 'com.qpp.cgp.domain.dynamicsize.configuration.ImpactUrlTemplate') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png';
                    }
                    return icon;
                }
            }
        ],
        root: {}
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var treePanel = Ext.create('Ext.tree.Panel', {
        title: '快速新建详情',
        width: 200,
        height: 150,
        store: store,
        rootVisible: false,
        multiSelect: true,
        tbar: {
            enableOverflow: true,
            items: [
                {
                    xtype: 'button',
                    text: i18n.getKey('expandAll'),
                    iconCls: 'icon_expandAll',
                    count: 1,//更据treePanel的初始状态，设置为0，或1
                    handler: function (btn) {
                        var treepanel = btn.ownerCt.ownerCt;
                        treepanel.el.mask();
                        console.time('x');
                        Ext.suspendLayouts();//挂起布局
                        if (btn.count % 2 == 0) {
                            treepanel.collapseAll(true);
                            Ext.resumeLayouts(true);
                            treepanel.el.unmask();
                            btn.setText(i18n.getKey('expandAll'));
                            btn.setIconCls('icon_expandAll');
                        } else {
                            treepanel.expandAll();
                            Ext.resumeLayouts(true);
                            treepanel.el.unmask();
                            btn.setText(i18n.getKey('collapseAll'));
                            btn.setIconCls('icon_collapseAll');
                        }
                        btn.count++;
                        console.timeEnd('x');
                    }
                },
                '->',
                {
                    xtype: 'trigger',
                    itemId: 'idResearch',
                    flex: 1,
                    maxWidth: 200,
                    minWidth: 100,
                    trigger1Cls: 'x-form-search-trigger',
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '查找Id',
                    onTrigger1Click: function (trigger) {//按钮操作
                        var trigger = this;
                        var treepanel = trigger.ownerCt.ownerCt;
                        treepanel.searchData(trigger, 'id');
                    },
                    listeners: {
                        'afterrender': function (textField) {
                            var treepanel = textField.ownerCt.ownerCt;
                            this.keyNav = Ext.create('Ext.util.KeyNav', textField.el, {
                                enter: function () {
                                    treepanel.searchData(textField, 'id');
                                }, scope: this
                            });
                        }
                    }
                },
                {
                    xtype: 'trigger',
                    itemId: 'descSearch',
                    flex: 1,
                    maxWidth: 200,
                    minWidth: 100,
                    trigger1Cls: 'x-form-search-trigger',
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '查找描述',
                    onTrigger1Click: function (trigger) {//按钮操作
                        var trigger = this;
                        var treepanel = trigger.ownerCt.ownerCt;
                        treepanel.searchData(trigger, 'description');
                    },
                    listeners: {
                        'afterrender': function (textField) {
                            var treepanel = textField.ownerCt.ownerCt;
                            this.keyNav = Ext.create('Ext.util.KeyNav', textField.el, {
                                enter: function () {
                                    treepanel.searchData(textField, 'description');
                                }, scope: this
                            });
                        }
                    }
                }
            ]
        },
        columns: [
            {
                xtype: 'treecolumn',
                dataIndex: 'description',
                flex: 1,
                text: '描述(编号)',
                renderer: function (value, metaData, record) {
                    if (record.get('clazz') == 'com.qpp.cgp.domain.dynamicsize.configuration.SheetTemplateConfig') {
                        return `<font color="green">大版模板:</font>` + value + `  <a href="#" class="atag_display" onclick="window.gotoConfig(\'${record.get('id')}\',\'${record.get('clazz')}\')" >(${record.get('id')})</a>`;
                    } else if (
                        record.get('clazz') == 'com.qpp.cgp.domain.dynamicsize.configuration.PageTemplateConfig') {
                        return `<font color="green">小版模板:</font>` + value + `  <a href="#" class="atag_display" onclick="window.gotoConfig(\'${record.get('id')}\',\'${record.get('clazz')}\')" >(${record.get('id')})</a>`;
                    } else if (record.get('clazz') == 'com.qpp.cgp.domain.dynamicsize.configuration.DsDataSource') {
                        return `<font color="green">数据源:</font>` + value + `  <a href="#" class="atag_display" onclick="window.gotoConfig(\'${record.get('id')}\',\'${record.get('clazz')}\')" >(${record.get('id')})</a>`;
                    } else if (record.get('clazz') == 'com.qpp.cgp.domain.dynamicsize.configuration.ImpactUrlTemplate') {
                        var requestTemplate = record.raw.requestTemplate;
                        return `<font color="green">请求参数配置:</font>` + value + `  <a href="#" class="atag_display" onclick="window.gotoConfig(\'${record.get('id')}\',\'${record.get('clazz')}\')" >(${record.get('id')})</a>;  ` +
                            '  <font color="green">请求模板:</font>' + requestTemplate.description + `  <a href="#" class="atag_display" onclick="window.gotoConfig(\'${requestTemplate.id}\',\'${requestTemplate.clazz}\')" >(${requestTemplate.id})</a>;`;

                    }
                }
            }
        ],
        searchData: function (view, searchField) {
            var treePanel = this;
            var mask = new Ext.LoadMask(treePanel, {
                msg: "查找中..."
            });
            var research = view.getValue().trim();
            if (research) {
                mask.show();
                var store = treePanel.store;
                var rootRecord = store.getRootNode();
                var selectRecordArray = [];
                var selectMode = treePanel.getSelectionModel();
                var count = 0;
                rootRecord.cascadeBy(function (node) {
                    if (node?.raw[searchField]?.toString()?.match(research)) {//模糊查找出所有匹配项
                        count++;
                        selectRecordArray.push((node));
                        treePanel.expandPath(node.getPath());
                    }
                });
                mask.hide();
                if (count == 0) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查无匹配项'));
                }
                selectMode.select(selectRecordArray);
            }
        },
        listeners: {
            afterrender: function () {
                var treePanel = this;
                CGP.compose.dspagetemplatequickcreate.model.Model.load(JSGetQueryString('id'), {
                    scope: null,
                    success: function (record) {
                        var detail = record.get('detail');
                        treePanel.store.getRootNode().appendChild(detail);
                        treePanel.expandAll();
                    }
                });
            }
        }
    });
    page.add(treePanel);

});