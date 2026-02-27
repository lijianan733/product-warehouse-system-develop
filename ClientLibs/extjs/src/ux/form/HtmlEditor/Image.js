/**
 * 重写submit 使用jquery进行图片提交
 */
Ext.define('CGP.product.edit.component.image.Submit', {
    override: 'Ext.form.action.Submit',


    doSubmit: function () {
        var me = this,
            ajaxOptions = Ext.apply(me.createCallback(), {
                url: me.getUrl(),
                method: me.getMethod(),
                headers: me.headers
            }),
            form = me.form,
            jsonSubmit = me.jsonSubmit || form.jsonSubmit,
            paramsProp = jsonSubmit ? 'jsonData' : 'params',
            formEl, formInfo;



        if (form.hasUpload()) {
            formInfo = me.buildForm();
            ajaxOptions.form = formInfo.formEl;
            ajaxOptions.isUpload = true;
            if (me.uploadByJqueryForm(ajaxOptions)) {
                return;
            }

        } else {
            ajaxOptions[paramsProp] = me.getParams(jsonSubmit);
        }

        Ext.Ajax.request(ajaxOptions);
        if (formInfo) {
            me.cleanup(formInfo);
        }
    },

    uploadByJqueryForm: function (options) {
        var me = this;
        var scope = options.scope;

        $(options.form).ajaxSubmit({
            type: options.method,
            url: options.url,
            success: function (data) {
                options.form.remove();
                //发送成功
                if (options.success) options.success.call(scope || this, data);
            },
            error: function (XmlHttpRequest, textStatus, errorThrown) {
                if (options.failure) options.failure.call(scope || this, textStatus);
            }
        });
        return true;
    }


});



/**
 * @author Shea Frederick - http://www.vinylfox.com
 * @class Ext.ux.form.HtmlEditor.Image
 * @extends Ext.util.Observable
 * <p>A plugin that creates an image button in the HtmlEditor toolbar for inserting an image. The method to select an image must be defined by overriding the selectImage method. Supports resizing of the image after insertion.</p>
 * <p>The selectImage implementation must call insertImage after the user has selected an image, passing it a simple image object like the one below.</p>
 * <pre>
 *      var img = {
 *         Width: 100,
 *         Height: 100,
 *         ID: 123,
 *         Title: 'My Image'
 *      };
 * </pre>
 */
Ext.define('Ext.ux.form.HtmlEditor.Image', {
    extend: Ext.util.Observable,
    alias: 'widget.htmleditorimage',
    mixins: ['Ext.ux.util.ResourceInit'],
    // Image language text
    langTitle: 'Insert Image',
    urlSizeVars: ['width', 'height'],

    uploadUrl: adminPath + 'file/upload',



    basePath: 'image.php',
    init: function (cmp) {
        var me = this;

        this.cmp = cmp;
        this.cmp.on('render', this.onRender, this);
        this.cmp.on('initialize', this.onInit, this, {
            delay: 100,
            single: true
        });
    },
    onEditorMouseUp: function (e) {
        Ext.get(e.getTarget()).select('img').each(function (el) {
            var w = el.getAttribute('width'),
                h = el.getAttribute('height'),
                src = el.getAttribute('src') + ' ';
            src = src.replace(new RegExp(this.urlSizeVars[0] + '=[0-9]{1,5}([&| ])'), this.urlSizeVars[0] + '=' + w + '$1');
            src = src.replace(new RegExp(this.urlSizeVars[1] + '=[0-9]{1,5}([&| ])'), this.urlSizeVars[1] + '=' + h + '$1');
            el.set({
                src: src.replace(/\s+$/, "")
            });
        }, this);

    },
    onInit: function () {
        Ext.EventManager.on(this.cmp.getDoc(), {
            'mouseup': this.onEditorMouseUp,
            buffer: 100,
            scope: this
        });
    },
    onRender: function () {
        var btn = this.cmp.getToolbar().add({
            iconCls: 'x-edit-image',
            handler: this.selectImage,
            scope: this,
            tooltip: this.langTitle,
            overflowText: this.langTitle
        });
    },
    selectImage: function () {
        var me = this;


        cmpCusor = this.cmp;
        var imgform = new Ext.FormPanel({
            region: 'center',
            labelWidth: 55,
            frame: false,
            bodyStyle: 'padding:5px 5px 0',
            autoScroll: true,
            border: false,
            fileUpload: true,
            items: [{
                xtype: 'filefield',
                fieldLabel: '选择文件',
                name: 'file',
                allowBlank: false,
                blankText: '文件不能为空',
                height: 25,
                anchor: '90%'
            }, {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('width'),
                itemId: 'width'
            }, {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('height'),
                itemId: 'height'
            }],
            buttons: [{
                text: '上传',
                type: 'submit',
                handler: function () {
                    if (!imgform.form.isValid()) {
                        return;
                    }
                    imgform.form.submit({
                        waitMsg: '正在上传',
                        url: me.uploadUrl,
                        success: function (form, action) {
                            var height = imgform.getComponent('height').getValue();
                            var width = imgform.getComponent('width').getValue();

                            var element = document.createElement("img");
                            if (!Ext.isEmpty(height) && !Ext.isEmpty(width)) {
                                element.src = imageServer + action.response.data.name + '/' + width + '/' + height;
                            } else {
                                element.src = imageServer + action.response.data.name;
                            }
                            if (Ext.isIE) {
                                cmpCusor.insertAtCursor(element.outerHTML);
                            } else {
                                var selection = cmpCusor.win.getSelection();
                                if (!selection.isCollapsed) {
                                    selection.deleteFromDocument();
                                }
                                selection.getRangeAt(0).insertNode(element);
                            }
                            win.hide();
                        },
                        failure: function (form, action) {
                            form.reset();
                            if (action.failureType == Ext.form.Action.SERVER_INVALID)
                                Ext.MessageBox.alert('警告', "失败");
                        }
                    });
                }
            }, {
                text: '关闭',
                type: 'submit',
                handler: function () {
                    win.close(this);
                }
            }]
        });
        var win = new Ext.Window({
            title: "上传图片",
            width: 300,
            height: 200,
            modal: true,
            border: false,
            iconCls: "picture.png",
            layout: "fit",
            items: imgform

        });
        win.show();
    },
    insertImage: function (img) {
        this.cmp.insertAtCursor('<img src="' + this.basePath + '?' + this.urlSizeVars[0] + '=' + img.Width + '&' + this.urlSizeVars[1] + '=' + img.Height + '&id=' + img.ID + '" title="' + img.Name + '" alt="' + img.Name + '">');
    }
});

Ext.define('Ext.ux.form.HtmlEditor.Maximize', {
    extend: Ext.util.Observable,
    alias: 'widget.htmleditormaximize',
    mixins: ['Ext.ux.util.ResourceInit'],
    // Image language text
    urlSizeVars: ['width', 'height'],




    init: function (cmp) {
        var me = this;

        this.cmp = cmp;
        this.cmp.on('render', this.onRender, this);
        this.cmp.on('initialize', this.onInit, this, {
            delay: 100,
            single: true
        });
    },
    onInit: function () {
        Ext.EventManager.on(this.cmp.getDoc(), {
            buffer: 100,
            scope: this
        });
    },
    onRender: function () {
        var btn = this.cmp.getToolbar().add({
            iconCls: 'x-htmleditor-maximize x-tool-maximize',
            handler: this.maximize,
            scope: this,
            tooltip: '全屏',
            overflowText: '全屏'
        });
    },
    maximize: function () {
        var me = this;

        console.log(me.htmleditor);
        var  htmlEditor = me.htmleditor.getComponent(me.editorItemId);
        var win = new Ext.Window({
            title: i18n.getKey(me.editorItemId),
            layout: 'fit',
            width: '100%',
            height: '100%',
            modal: true,
            border: false,
            items:[{
                name: me.editorItemId,
                xtype: 'htmleditor',
                fieldLabel: false,
                itemId: me.editorItemId,
                listeners: {
                    change: function(){
                        var that = this;
                        htmlEditor.setValue(that.getValue());

                    }
                },
                value: htmlEditor.getValue(),
                plugins: [Ext.create('Ext.ux.form.HtmlEditor.Table'),
                    Ext.create('Ext.ux.form.HtmlEditor.Image')]
            }]

        });
        win.show();
    }

});