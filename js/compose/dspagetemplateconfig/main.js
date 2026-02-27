/**
 * Created by admin on 2019/4/10.
 */

Ext.onReady(function () {
    function getQueryString(name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }

    var controller = Ext.create('CGP.compose.dspagetemplateconfig.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('dspagetemplateconfig'),
        block: 'compose/dspagetemplateconfig',
        editPage: 'edit.html',
        //权限控制
        //accessControl: true,
        tbarCfg: {
            btnExport: {
                disabled: false,
                text: '拷贝',
                iconCls: 'icon_copy',
                copyQuery: function (id) {
                    const url = adminPath + `api/copy/templateconfigs/page?id=${id}`;

                    JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                const data = responseText?.data?.content || responseText?.data;

                                Ext.Msg.alert('提示', '拷贝成功', function () {
                                    JSOpen({
                                        id: 'dspagetemplateconfigpage',
                                        url: path + 'partials/compose/dspagetemplateconfig/main.html' +
                                            '?_id=' + data['_id'],
                                        title: i18n.getKey('小版模板配置'),
                                        refresh: true
                                    })
                                })
                            }
                        }
                    }, true);
                },
                handler: function (btn) {
                    var grid = page.grid,
                        result = null,
                        store = grid.getStore(),
                        selected = grid.getSelectionModel().getSelection();

                    if (selected.length === 1) {
                        selected.forEach(item => {
                            result = item.data['_id'];
                        })

                        Ext.Msg.confirm('提示', '确定拷贝?', function (selector) {
                            if (selector === 'yes') {
                                btn.copyQuery(result);
                            }
                        })
                    } else {
                        Ext.Msg.alert('提示', '请选择一条数据!');
                    }
                }
            },
        },
        gridCfg: {
            store: Ext.create("CGP.compose.dspagetemplateconfig.store.Dspagetemplateconfig"),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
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
                    text: i18n.getKey('pageType'),
                    dataIndex: 'pageType',
                    xtype: 'gridcolumn',
                    width: 250,
                    itemId: 'pageType',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('dataSourceId'),
                    dataIndex: 'dataSourceId',
                    xtype: 'componentcolumn',
                    itemId: 'dataSourceId',
                    sortable: false,
                    width: 200,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看dataSource"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" id="click-dataSource" style="color: blue">' + value + '</a>',
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById('click-dataSource');
                                    clickElement.addEventListener('click', function () {
                                        JSOpen({
                                            id: 'dataSourcepepage',
                                            url: path + 'partials/compose/dsdatasource/main.html?id=' + value,
                                            title: i18n.getKey('dataSource'),
                                            refresh: true
                                        })
                                    }, false);

                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('templateFileName'),
                    dataIndex: 'templateFileName',
                    xtype: 'gridcolumn',
                    width: 200,
                    itemId: 'templateFileName',
                    sortable: true
                },
                {
                    text: i18n.getKey('templateFileNameV2'),
                    dataIndex: 'templateFileNameV2',
                    xtype: 'gridcolumn',
                    width: 200,
                    //hidden: true,
                    itemId: 'templateFileNameV2'
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    xtype: 'gridcolumn',
                    flex: 1,
                    itemId: 'description',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                }
            ]
        },
        // 搜索框
        filterCfg: {
            defaults: {
                isLike: false
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'numberfield',
                    listeners: {
                        render: function (comp) {
                            var pageTemplateId = getQueryString('pageTemplateId');
                            if (pageTemplateId) {
                                comp.setValue(pageTemplateId);
                            }
                        }
                    },
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'code',
                    name: 'pageType',
                    xtype: 'textfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('pageType'),
                    itemId: 'pageType'
                }
            ]
        }

    });
});
