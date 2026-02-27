/**
 * @author nan
 * @date 2025/6/11
 * @description 使用uEditor库的新html编辑组件
 * 对uEditor的配置，只能通过url参数进行传递，通过message进行数据交互
 */
Ext.define('Ext.ux.form.field.HtmlEditorV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.html_editor_v2',
    layout: {
        type: 'fit'
    },
    defaults: {},
    labelAlign: 'left',
    minHeight: 500,
    items: [],
    iframeId: null,
    uEditor: null,
    WinIframeId: null,
    winUEditor: null,//弹窗里面的编辑器
    rawData: null,
    getUEditor: function () {
        var me = this;
        var iframeId = me.iframeId;
        return me.uEditor;
    },
    setReadOnly: function (bool) {
        var me = this;
        if (bool) {
            me.uEditor.setDisabled();
        } else {
            me.uEditor.setEnabled();
        }
    },
    setDisabled: function (bool) {
        var me = this;
        var label = me.labelConnector;
        if (bool) {
            me.el.query('label')[0].style.opacity = 0.3;
            me.uEditor.setDisabled();
        } else {
            me.el.query('label')[0].style.opacity = 1;
            me.uEditor.setEnabled();

        }
    },
    getValue: function () {
        var me = this;
        if (me.rendered) {
            return me.uEditor.getAllHtml();
        } else {
            return me.rawData;
        }
    },
    setValue: function (data) {
        var me = this;
        me.rawData = data;
        if (me.rendered) {
            me.uEditor.setContent(data ?? '');
        } else {
            me.on('afterrender', function () {
                me.uEditor.setContent(data ?? '');
            });
        }
    },
    listeners: {
        afterrender: function () {
            var me = this;
            me.iframeId = JSGetUUID();
            //uEditor的配置只能通过url参数进行控制
            var container = me.add({
                xtype: 'container',
                style: {
                    'border-width': '1px',
                    'border-style': 'solid',
                    'border-color': 'silver #d9d9d9 #d9d9d9',
                },
                html: `<iframe id="${me.iframeId}" height="100%" width="100%" frameborder="0" ` +
                    `src="${path + '/ClientLibs/ueditor/ueditor.html?diy_full_screen=true'}" ` +
                    'style=""></iframe>',
            });
        }
    },
    initComponent: function () {
        var me = this;
        window.addEventListener("message", function (event) {
            var eventData = event.data;
            //和内部的iframe交互
            if (eventData?.data?.message == 'editor_ready') {
                me.uEditor = document.getElementById(me.iframeId)?.contentWindow?.uEditor;
                me.winUEditor = document.getElementById(me.WinIframeId)?.contentWindow?.uEditor;
                if (me.uEditor) {

                }
                if (me.winUEditor) {
                    var currentData = me.getValue();
                    JSSetLoading(true);
                    setTimeout(function () {
                        me.winUEditor.setContent(currentData ?? '');
                        JSSetLoading(false);
                    }, 500);
                }
                console.log(eventData);
            } else if (eventData?.data?.message == 'diy_full_screen') {
                console.log('diy_full_screen');
                me.WinIframeId = JSGetUUID()
                var win = Ext.create('Ext.window.Window', {
                    width: 600,
                    height: 600,
                    modal: true,
                    container: true,
                    maximized: true,
                    title: '全屏编辑',
                    uEditor: null,
                    html: `<iframe id="${me.WinIframeId}" height="100%" width="100%" frameborder="0" ` +
                        `src="${path + '/ClientLibs/ueditor/ueditor.html?diy_full_screen=false'}" ` +
                        'style=""></iframe>',
                    bbar: {
                        xtype: 'bottomtoolbar',
                        saveBtnCfg: {
                            handler: function (btn) {
                                var win = btn.ownerCt.ownerCt;
                                var currentData = me.winUEditor.getContent();
                                me.setValue(currentData);
                                win.close();
                            }
                        }
                    }
                });
                win.show()
            }
        });
        me.callParent();
    }
})
